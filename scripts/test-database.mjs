import assert from "node:assert/strict";
import { once } from "node:events";
import { createInterface } from "node:readline";
import { setTimeout } from "node:timers/promises";

const offerVersions = [
  "7a200000-0000-4000-8000-000000000001",
  "7a200000-0000-4000-8000-000000000002",
];

async function raceAdmission(
  stack,
  body,
  start,
  requests,
  routine = "start_analysis_run",
) {
  const holder = stack.sqlSession();
  const output = createInterface({ input: holder.stdout });
  const exit = once(holder, "exit");
  const ready = once(output, "line", { signal: AbortSignal.timeout(10000) });
  let pending;
  let waiters = 0;
  try {
    holder.stdin.write(`
      begin;
      select id from public.tenant where id = '${body.p_tenant_id}' for no key update
      \\gset
      \\echo lock-held
    `);
    assert.deepEqual(await ready, ["lock-held"]);
    pending = Promise.allSettled(
      requests.map((request) => start({ ...body, ...request })),
    );
    for (
      let attempt = 0;
      attempt < 30 && waiters < requests.length;
      attempt++
    ) {
      await setTimeout(100);
      waiters = Number(
        stack.sql(`
        select count(*) from pg_stat_activity
        where usename = 'authenticator' and wait_event_type = 'Lock'
          and query like '%${routine}%';
      `),
      );
    }
  } finally {
    holder.stdin.end("commit;\n");
    const [code] = await exit;
    output.close();
    assert.equal(code, 0, "The concurrent test lock should release.");
  }
  const results = await pending;
  assert.equal(
    waiters,
    requests.length,
    "Both requests must compete for the database lock.",
  );
  return results.map((result) => {
    if (result.status === "rejected") throw result.reason;
    return result.value;
  });
}

function counts(stack, tenantId) {
  return stack.sql(`
    with workspace as (select '${tenantId}'::uuid as id)
    select
      (select count(*) from public.analysis_run where tenant_id = workspace.id),
      (select count(*) from public.job_outbox where tenant_id = workspace.id),
      (select count(*) from public.usage_reservation where tenant_id = workspace.id),
      (select coalesce(sum(units), 0) from public.usage_reservation where tenant_id = workspace.id)
    from workspace;
  `);
}

function rejected(result, status, message) {
  assert.equal(result.status, status, message);
  assert.equal(result.body.message, message);
}

export async function runDatabaseChecks(
  stack,
  { origin, anonKey, owners, request },
  replay,
) {
  async function session(owner, index) {
    const login = await request(`${origin}/auth/v1/token?grant_type=password`, {
      method: "POST",
      signal: AbortSignal.timeout(10000),
      headers: {
        Authorization: `Bearer ${anonKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email: owner.email, password: owner.password }),
    });
    assert.equal(login.status, 200, "Synthetic account login");
    const { access_token: token, user } = await login.json();
    assert.ok(
      typeof token === "string" && token.length > 0,
      "Missing account token",
    );
    const db = async (path, options = {}) => {
      const response = await request(`${origin}/rest/v1/${path}`, {
        ...options,
        signal: AbortSignal.timeout(25000),
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });
      return { status: response.status, body: await response.json() };
    };
    const body = {
      p_tenant_id: owner.tenantId,
      p_offer_version_id: offerVersions[index],
      p_idempotency_key: "shared-request",
      p_sector: "appointments",
      p_region: index === 0 ? "tr-23" : "tr-44",
      p_target_count: 2,
      p_min_fit: 70,
      p_max_analyses: 4,
    };
    return {
      db,
      id: user.id,
      tenantId: owner.tenantId,
      body,
      start: (parameters = body) =>
        db("rpc/start_analysis_run", {
          method: "POST",
          body: JSON.stringify(parameters),
        }),
    };
  }

  const [a, b] = await Promise.all(owners.map(session));
  assert.notEqual(a.id, b.id);
  const anon = await request(`${origin}/rest/v1/rpc/start_analysis_run`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${anonKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(a.body),
    signal: AbortSignal.timeout(10000),
  });
  assert.ok(
    [401, 403, 404].includes(anon.status),
    "Anonymous research admission must fail",
  );
  await anon.body?.cancel();

  for (const [own, other] of [
    [a, b],
    [b, a],
  ]) {
    const offerUpdate = {
      p_tenant_id: own.tenantId,
      p_offer_id: null,
      p_expected_version: null,
      p_name: "Örnek teklif",
      p_problem: "Örnek randevu yolunu düzenler.",
      p_regions: ["tr-23"],
      p_exclusion: null,
      p_price_min: null,
      p_price_max: null,
    };
    const saveOffer = (body) =>
      own.db("rpc/save_appointment_offer", {
        method: "POST",
        body: JSON.stringify(body),
      });
    rejected(
      await saveOffer({ ...offerUpdate, p_tenant_id: other.tenantId }),
      404,
      "workspace_not_found",
    );
    const [otherOffer] = (await other.db("offer?select=id")).body;
    rejected(
      await saveOffer({
        ...offerUpdate,
        p_offer_id: otherOffer.id,
        p_expected_version: 1,
      }),
      404,
      "offer_not_found",
    );
    assert.deepEqual(await own.db("tenant?select=id"), {
      status: 200,
      body: [{ id: own.tenantId }],
    });
    for (const relation of [
      "membership",
      "offer",
      "offer_version",
      "entitlement",
    ]) {
      assert.deepEqual(await own.db(`${relation}?select=tenant_id`), {
        status: 200,
        body: [{ tenant_id: own.tenantId }],
      });
      assert.deepEqual(
        await own.db(
          `${relation}?select=tenant_id&tenant_id=eq.${other.tenantId}`,
        ),
        {
          status: 200,
          body: [],
        },
      );
    }
    rejected(await own.start(other.body), 404, "workspace_not_found");
    rejected(
      await own.start({
        ...own.body,
        p_offer_version_id: other.body.p_offer_version_id,
      }),
      404,
      "offer_version_not_found",
    );
    const write = await own.db("offer_version", {
      method: "POST",
      body: JSON.stringify({ tenant_id: other.tenantId }),
    });
    assert.equal(
      write.status,
      403,
      "Clients cannot bypass the offer write boundary",
    );
    assert.equal(counts(stack, own.tenantId), "0|0|0|0");
  }
  console.log(
    "✓ Two Auth accounts can only read their own workspace and offers",
  );

  const [first, simultaneousReplay] = await raceAdmission(
    stack,
    a.body,
    a.start,
    [{}, {}],
  );
  assert.equal(first.status, 200, first.body.message);
  assert.deepEqual(first, simultaneousReplay);
  const [aRun] = first.body;
  assert.match(aRun.run_id, /^[a-f0-9-]{36}$/);
  assert.equal(aRun.state, "queued");
  assert.deepEqual(await a.start(), first);
  assert.equal(counts(stack, a.tenantId), "1|1|1|4");
  rejected(
    await a.start({ ...a.body, p_min_fit: 80 }),
    409,
    "idempotency_conflict",
  );
  rejected(
    await a.start({
      ...a.body,
      p_idempotency_key: "new-active-request",
      p_target_count: 1,
      p_max_analyses: 1,
    }),
    409,
    "active_run_exists",
  );
  rejected(
    await a.start({ ...a.body, p_target_count: 5 }),
    422,
    "invalid_research_request",
  );
  assert.equal(counts(stack, a.tenantId), "1|1|1|4");
  console.log(
    "✓ Two overlapping requests and one retry produce one run, one outbox row and one reservation",
  );

  const bBody = { ...b.body, p_max_analyses: 3 };
  const bResult = await b.start(bBody);
  assert.equal(bResult.status, 200, bResult.body.message);
  const [bRun] = bResult.body;
  assert.match(bRun.run_id, /^[a-f0-9-]{36}$/);
  assert.notEqual(
    bRun.run_id,
    aRun.run_id,
    "The same key is independent across workspaces",
  );
  for (const [own, ownRun, otherRun] of [
    [a, aRun, bRun],
    [b, bRun, aRun],
  ]) {
    assert.deepEqual(await own.db("analysis_run?select=id"), {
      status: 200,
      body: [{ id: ownRun.run_id }],
    });
    assert.deepEqual(
      await own.db(`analysis_run?select=id&id=eq.${otherRun.run_id}`),
      { status: 200, body: [] },
    );
    assert.deepEqual(await own.db("usage_reservation?select=run_id"), {
      status: 200,
      body: [{ run_id: ownRun.run_id }],
    });
    assert.deepEqual(
      await own.db(
        `usage_reservation?select=run_id&run_id=eq.${otherRun.run_id}`,
      ),
      { status: 200, body: [] },
    );
    assert.ok(
      [403, 404].includes((await own.db("job_outbox?select=run_id")).status),
    );
    const directWrite = await own.db(`analysis_run?id=eq.${otherRun.run_id}`, {
      method: "PATCH",
      body: JSON.stringify({ state: "completed" }),
    });
    assert.equal(
      directWrite.status,
      403,
      "Clients cannot change run state directly",
    );
  }

  stack.sql(`
    do $$
    begin
      begin
        insert into public.job_outbox (tenant_id, run_id) values ('${a.tenantId}', '${bRun.run_id}');
        raise exception 'A cross-workspace outbox reference was accepted';
      exception when foreign_key_violation then null;
      end;
    end;
    $$;
    update public.analysis_run set state = 'completed'
    where tenant_id = '${b.tenantId}' and id = '${bRun.run_id}';
    alter table public.usage_reservation add constraint test_rollback_reject_two check (units <> 2) not valid;
  `);
  assert.deepEqual(await b.start(bBody), {
    status: 200,
    body: [{ run_id: bRun.run_id, state: "completed" }],
  });
  assert.equal(counts(stack, b.tenantId), "1|1|1|3");
  console.log(
    "✓ Run and reservation reads are isolated, and outbox references cannot cross workspaces",
  );

  const remaining = {
    ...bBody,
    p_max_analyses: 2,
    p_idempotency_key: "last-two-units",
  };
  const failed = await b.start(remaining);
  assert.equal(
    failed.body.code,
    "23514",
    "The database must reject the deliberately invalid reservation",
  );
  assert.equal(counts(stack, b.tenantId), "1|1|1|3");
  stack.sql(
    "alter table public.usage_reservation drop constraint test_rollback_reject_two;",
  );
  const competition = await raceAdmission(stack, remaining, b.start, [
    {},
    { p_idempotency_key: "competing-request" },
  ]);
  assert.deepEqual(competition.map(({ status }) => status).sort(), [200, 429]);
  rejected(
    competition.find(({ status }) => status === 429),
    429,
    "analysis_quota_exhausted",
  );
  assert.equal(counts(stack, b.tenantId), "2|2|2|5");
  assert.equal(counts(stack, a.tenantId), "1|1|1|4");
  assert.deepEqual(await a.start(), first);
  console.log(
    "✓ A failed reservation rolls back all writes; competing requests cannot overspend the quota",
  );

  await replay();
  assert.equal(
    stack.sql(
      "select version from supabase_migrations.schema_migrations order by version;",
    ),
    [
      "20261211000000",
      "20261211000100",
      "20261211000200",
      "20261211000300",
      "20261220000000",
      "20261221000000",
      "20261221000100",
    ].join("\n"),
  );
  assert.equal(counts(stack, a.tenantId), "1|1|1|4");
  assert.equal(counts(stack, b.tenantId), "2|2|2|5");
  assert.deepEqual(await a.start(), first);
  console.log(
    "✓ Migrations replay without replacing offers, quota or accepted requests",
  );

  const privateClaim = await a.db("rpc/claim_fixture_run", {
    method: "POST",
    body: "{}",
  });
  assert.ok([403, 404].includes(privateClaim.status));

  const claim = () =>
    JSON.parse(
      stack.sql(
        "set role service_role; select public.claim_fixture_run()::text;",
      ),
    );
  const leaseArgs = ({ tenantId, runId, leaseId }) =>
    `'${tenantId}', '${runId}', '${leaseId}'`;
  const originalLease = claim();
  assert.equal(originalLease.runId, aRun.run_id);
  stack.sql(
    `update public.job_outbox set lease_until = now() - interval '1 second' where run_id = '${aRun.run_id}';`,
  );
  const activeLease = claim();
  assert.equal(activeLease.runId, aRun.run_id);
  assert.notEqual(activeLease.leaseId, originalLease.leaseId);
  assert.equal(
    stack.sql(
      `set role service_role; select public.mark_fixture_analyzing(${leaseArgs(originalLease)}, 1);`,
    ),
    "f",
  );
  assert.equal(
    stack.sql(
      `set role service_role; select public.mark_fixture_analyzing(${leaseArgs(activeLease)}, 1);`,
    ),
    "t",
  );

  const cancel = (workspace, id) =>
    workspace.db("rpc/cancel_fixture_run", {
      method: "POST",
      body: JSON.stringify({ p_tenant_id: workspace.tenantId, p_run_id: id }),
    });
  rejected(await cancel(b, aRun.run_id), 404, "run_not_found");
  assert.deepEqual(await cancel(a, aRun.run_id), {
    status: 200,
    body: "canceled",
  });
  assert.deepEqual(await cancel(a, aRun.run_id), {
    status: 200,
    body: "canceled",
  });
  assert.equal(
    stack.sql(
      `set role service_role; select public.finish_fixture_run(${leaseArgs(activeLease)}, null);`,
    ),
    "f",
  );
  assert.equal(counts(stack, a.tenantId), "1|0|1|0");
  console.log(
    "✓ Expired claims and late publication after cancellation cannot write or consume quota",
  );

  const emptyLease = claim();
  assert.equal(emptyLease.tenantId, b.tenantId);
  assert.equal(
    stack.sql(
      `set role service_role; select public.mark_fixture_analyzing(${leaseArgs(emptyLease)}, 0);`,
    ),
    "t",
  );
  assert.equal(
    stack.sql(
      `set role service_role; select public.finish_fixture_run(${leaseArgs(emptyLease)}, '[]');`,
    ),
    "t",
  );
  assert.equal(
    stack.sql(
      `set role service_role; select public.finish_fixture_run(${leaseArgs(emptyLease)}, '[]');`,
    ),
    "f",
  );
  assert.equal(counts(stack, b.tenantId), "2|1|2|3");
  assert.deepEqual(
    await b.db(
      `analysis_run?id=eq.${emptyLease.runId}&select=state,stop_reason`,
    ),
    {
      status: 200,
      body: [{ state: "completed", stop_reason: "no_candidates" }],
    },
  );
  console.log(
    "✓ Empty discovery settles zero analyses and duplicate completion is ignored",
  );

  const scheduled = await a.start({
    ...a.body,
    p_idempotency_key: "restricted-evidence",
  });
  assert.equal(scheduled.status, 200);
  const published = claim();
  assert.equal(published.runId, scheduled.body[0].run_id);
  const candidateId = "b5000000-0000-4000-8000-000000000001";
  const observationId = "b5000000-0000-4000-8000-000000000002";
  const payload = [
    {
      id: candidateId,
      name: "Örnek İzolasyon Kaydı",
      domain: "izolasyon.example",
      assessment: null,
      evidence: [
        {
          excerpt: "Örnek sayfaya erişilemedi.",
          observation: {
            id: observationId,
            candidateId,
            observedAt: Date.UTC(2026, 11, 11),
            signal: { kind: "appointment_service" },
            status: "inaccessible",
            source: {
              id: "izolasyon",
              url: "https://izolasyon.example/hizmetler",
              kind: "public_page",
              rightsVersion: "fixture-v1",
              allowedForScoring: true,
            },
            method: "fixture",
            extractorVersion: "fixture-v1",
            confidence: "low",
            confidenceReason: "Örnek sayfa yanıt vermedi.",
            scope: "Örnek hizmet sayfası",
            reference: "izolasyon",
          },
        },
      ],
    },
  ];
  assert.equal(
    stack.sql(
      `set role service_role; select public.mark_fixture_analyzing(${leaseArgs(published)}, 1);`,
    ),
    "t",
  );
  assert.equal(
    stack.sql(
      `set role service_role; select public.finish_fixture_run(${leaseArgs(published)}, $fixture$${JSON.stringify(payload)}$fixture$::jsonb);`,
    ),
    "t",
  );
  for (const [relation, id] of [
    ["research_candidate", candidateId],
    ["research_observation", observationId],
  ]) {
    const path = `${relation}?run_id=eq.${published.runId}&select=id`;
    assert.deepEqual(await a.db(path), { status: 200, body: [{ id }] });
    assert.deepEqual(await b.db(path), { status: 200, body: [] });
  }
  assert.equal(counts(stack, a.tenantId), "2|0|2|0");
  console.log(
    "✓ Published candidates and observations remain private to their workspace",
  );

  // M1 B6.1: drafts are rendered by the database from stored evidence.
  const day = 24 * 60 * 60 * 1000;
  const now = Date.now();
  const draftUuid = (n) =>
    `b6000000-0000-4000-8000-${String(n).padStart(12, "0")}`;
  let observationCounter = 100;
  function evidence(candidate, kind, excerpt, options = {}) {
    const {
      signal = { kind },
      status = "observed",
      verdict = "supports",
      age = day,
      source = {},
    } = options;
    const id = draftUuid(++observationCounter);
    return {
      excerpt,
      observation: {
        id,
        candidateId: candidate,
        signal,
        observedAt: now - age,
        status,
        ...(status === "observed" && { verdict }),
        source: {
          id: `taslak-${id}`,
          url: `https://taslak.example/${kind}`,
          kind: "public_page",
          rightsVersion: "fixture-v1",
          allowedForScoring: true,
          ...source,
        },
        method: "fixture",
        extractorVersion: "fixture-v1",
        confidence: "high",
        confidenceReason: "Örnek kayıtta açıkça belirtilmiş.",
        scope: "Yalnız örnek sayfa.",
        reference: `taslak-${id}`,
      },
    };
  }
  const evaluated = {
    status: "evaluated",
    eligibleForHighFit: true,
    fitScore: 80,
    coverage: 1,
    components: [],
  };
  const ids = {
    usable: draftUuid(1),
    stale: draftUuid(2),
    unassessed: draftUuid(3),
    excluded: draftUuid(4),
    race: draftUuid(5),
  };
  const sources = {
    usable: [
      evidence(
        ids.usable,
        "appointment_service",
        "Seanslarımız randevuyla yapılır.",
      ),
      evidence(
        ids.usable,
        "manual_intake",
        "Randevu taleplerini telefonla alıyoruz.",
      ),
      evidence(ids.usable, "market", "Eski pazar notu.", { age: 40 * day }),
      evidence(ids.usable, "public_channel", "WhatsApp kanalımız yok.", {
        signal: { kind: "public_channel", channel: "whatsapp" },
        verdict: "refutes",
      }),
      evidence(ids.usable, "intake_issue", "Bağlantı 500 yanıtı verdi.", {
        signal: { kind: "intake_issue", repeatedStatus: 500 },
        source: { kind: "public_get_check" },
      }),
      evidence(ids.usable, "appointment_service", "İzinsiz kaynak cümlesi.", {
        source: { allowedForScoring: false },
      }),
    ],
    stale: [
      evidence(ids.stale, "market", "Süresi geçmiş pazar notu.", {
        age: 31 * day,
      }),
      evidence(ids.stale, "manual_intake", "İzinsiz telefon notu.", {
        source: { allowedForScoring: false },
      }),
    ],
    unassessed: [
      evidence(ids.unassessed, "appointment_service", "Sayfa yanıt vermedi.", {
        status: "inaccessible",
      }),
    ],
    excluded: [
      evidence(
        ids.excluded,
        "appointment_service",
        "Randevuyla hizmet veriyoruz.",
      ),
    ],
    race: [
      evidence(
        ids.race,
        "appointment_service",
        "Örnek randevu hizmeti.".padEnd(1000, "a"),
      ),
      evidence(
        ids.race,
        "manual_intake",
        "Örnek telefon randevusu.".padEnd(1000, "b"),
      ),
      evidence(
        ids.race,
        "market",
        "Örnek Elazığ pazar gözlemi.".padEnd(1000, "c"),
      ),
      evidence(
        ids.race,
        "intake_issue",
        "İki kontrolde rezervasyon bağlantısı 404 verdi.".padEnd(1000, "d"),
        {
          signal: { kind: "intake_issue", repeatedStatus: 404 },
          source: { kind: "public_get_check" },
        },
      ),
    ],
  };
  const draftPayload = [
    ["usable", "Örnek Taslak Atölyesi", "taslak-bir.example", evaluated],
    ["stale", "Örnek Eski Kayıt", "taslak-iki.example", evaluated],
    ["unassessed", "Örnek Yanıtsız Kayıt", "taslak-uc.example", null],
    [
      "excluded",
      "Örnek Dışlanan Kayıt",
      "taslak-dort.example",
      { ...evaluated, status: "excluded", eligibleForHighFit: false },
    ],
    ["race", "Örnek Yarış Atölyesi", "taslak-bes.example", evaluated],
  ].map(([key, name, domain, assessment]) => ({
    id: ids[key],
    name,
    domain,
    assessment,
    evidence: sources[key],
  }));
  const draftRun = await a.start({
    ...a.body,
    p_idempotency_key: "evidence-drafts",
    p_target_count: 1,
    p_max_analyses: 5,
  });
  assert.equal(draftRun.status, 200, draftRun.body.message);
  const draftRunId = draftRun.body[0].run_id;
  let draftLease;
  for (
    let attempt = 0;
    attempt < 5 && draftLease?.runId !== draftRunId;
    attempt++
  ) {
    draftLease = claim();
    assert.ok(draftLease, "The draft run should be claimable");
  }
  assert.equal(draftLease.runId, draftRunId);
  assert.equal(
    stack.sql(
      `set role service_role; select public.mark_fixture_analyzing(${leaseArgs(draftLease)}, 5);`,
    ),
    "t",
  );
  assert.equal(
    stack.sql(
      `set role service_role; select public.finish_fixture_run(${leaseArgs(draftLease)}, $fixture$${JSON.stringify(draftPayload)}$fixture$::jsonb);`,
    ),
    "t",
  );
  const offerA = a.body.p_offer_version_id;
  const createDraft = (workspace, candidate, overrides = {}) =>
    workspace.db("rpc/create_candidate_draft", {
      method: "POST",
      body: JSON.stringify({
        p_tenant_id: workspace.tenantId,
        p_run_id: draftRunId,
        p_candidate_id: candidate,
        p_offer_version_id: offerA,
        ...overrides,
      }),
    });
  const draftCount = () =>
    stack.sql("select count(*) from public.research_draft;");
  const claimCount = () =>
    stack.sql("select count(*) from public.research_draft_claim;");

  const created = await createDraft(a, ids.usable);
  assert.equal(created.status, 200, created.body.message);
  assert.equal(created.body.created, true);
  const draftId = created.body.draft_id;
  const [draft] = (
    await a.db(
      `research_draft?select=id,subject,body,generation_method,data_origin,offer_version_id&candidate_id=eq.${ids.usable}`,
    )
  ).body;
  assert.equal(draft.subject, "Randevu Talebi A hakkında kısa bir not");
  assert.equal(
    draft.body,
    "Merhaba Örnek Taslak Atölyesi ekibi,\n\nHerkese açık örnek sayfalarınızda şunları not ettim:\n- Seanslarımız randevuyla yapılır.\n- Randevu taleplerini telefonla alıyoruz.\n\nSunduğum hizmet, “Randevu Talebi A”: Randevu taleplerini WhatsApp üzerinden düzenler.\n\nUygun görürseniz kısa bir görüşme için zaman ayırabilirim.\n\nSelamlar",
  );
  assert.deepEqual(
    [draft.generation_method, draft.data_origin, draft.offer_version_id],
    ["template", "synthetic", offerA],
  );
  const storedClaims = (
    await a.db(
      `research_draft_claim?select=position,subject,text,observation_id&draft_id=eq.${draftId}&order=position`,
    )
  ).body;
  assert.deepEqual(
    storedClaims.map(({ position, subject, text, observation_id: source }) => [
      position,
      subject,
      text,
      source,
    ]),
    [
      [
        1,
        "company",
        "Seanslarımız randevuyla yapılır.",
        sources.usable[0].observation.id,
      ],
      [
        2,
        "company",
        "Randevu taleplerini telefonla alıyoruz.",
        sources.usable[1].observation.id,
      ],
      [3, "offer", "Randevu taleplerini WhatsApp üzerinden düzenler.", null],
    ],
  );
  assert.deepEqual(await createDraft(a, ids.usable), {
    status: 200,
    body: { draft_id: draftId, created: false },
  });
  assert.equal(draftCount(), "1");
  console.log(
    "✓ A draft is rendered from stored evidence and the fixed offer version only; retries return it",
  );

  const [raceOne, raceTwo] = await raceAdmission(
    stack,
    {
      p_tenant_id: a.tenantId,
      p_run_id: draftRunId,
      p_candidate_id: ids.race,
      p_offer_version_id: offerA,
    },
    (parameters) =>
      a.db("rpc/create_candidate_draft", {
        method: "POST",
        body: JSON.stringify(parameters),
      }),
    [{}, {}],
    "create_candidate_draft",
  );
  assert.equal(raceOne.status, 200, raceOne.body.message);
  assert.equal(raceTwo.status, 200, raceTwo.body.message);
  assert.equal(raceOne.body.draft_id, raceTwo.body.draft_id);
  assert.deepEqual([raceOne.body.created, raceTwo.body.created].sort(), [
    false,
    true,
  ]);
  assert.equal(draftCount(), "2");
  assert.equal(claimCount(), "8");
  const longDraftId = raceOne.body.draft_id;
  const longDraft = await a.db(
    `research_draft?select=body&id=eq.${longDraftId}`,
  );
  assert.equal(longDraft.status, 200);
  assert.ok(longDraft.body[0].body.length > 4000);
  const longClaims = await a.db(
    `research_draft_claim?select=text&draft_id=eq.${longDraftId}&subject=eq.company&order=position`,
  );
  assert.equal(longClaims.status, 200);
  assert.deepEqual(
    longClaims.body.map(({ text }) => text),
    sources.race.map(({ excerpt }) => excerpt),
  );
  for (const { excerpt } of sources.race) {
    assert.ok(longDraft.body[0].body.includes(excerpt));
  }
  console.log("✓ Two simultaneous draft requests create one draft");
  console.log("✓ Four maximum-length evidence excerpts are stored in full");

  rejected(
    await createDraft(b, ids.usable, { p_tenant_id: a.tenantId }),
    404,
    "workspace_not_found",
  );
  rejected(await createDraft(b, ids.usable), 404, "run_not_found");
  rejected(
    await createDraft(a, ids.usable, {
      p_offer_version_id: b.body.p_offer_version_id,
    }),
    409,
    "offer_version_mismatch",
  );
  rejected(await createDraft(a, draftUuid(99)), 404, "candidate_not_found");
  rejected(await createDraft(a, ids.stale), 422, "no_usable_evidence");
  rejected(
    await createDraft(a, ids.unassessed),
    422,
    "candidate_not_draftable",
  );
  rejected(await createDraft(a, ids.excluded), 422, "candidate_not_draftable");
  rejected(
    await createDraft(a, ids.usable, { p_run_id: aRun.run_id }),
    409,
    "run_not_ready",
  );
  const anonymous = await request(
    `${origin}/rest/v1/rpc/create_candidate_draft`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${anonKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        p_tenant_id: a.tenantId,
        p_run_id: draftRunId,
        p_candidate_id: ids.usable,
        p_offer_version_id: offerA,
      }),
      signal: AbortSignal.timeout(10000),
    },
  );
  assert.ok([401, 403, 404].includes(anonymous.status));
  await anonymous.body?.cancel();
  assert.equal(draftCount(), "2");
  for (const relation of ["research_draft", "research_draft_claim"]) {
    assert.deepEqual(await b.db(`${relation}?select=tenant_id`), {
      status: 200,
      body: [],
    });
    for (const write of [
      { method: "POST", body: JSON.stringify({ tenant_id: a.tenantId }) },
      {
        method: "PATCH",
        body: JSON.stringify(
          relation === "research_draft"
            ? { body: "Uydurma" }
            : { text: "Uydurma" },
        ),
      },
      { method: "DELETE" },
    ]) {
      const result = await a.db(
        `${relation}?tenant_id=eq.${a.tenantId}`,
        write,
      );
      assert.ok(
        [401, 403].includes(result.status),
        `${relation} ${write.method} returned ${result.status} ${JSON.stringify(result.body)}`,
      );
    }
  }
  console.log(
    "✓ Another workspace, wrong offer version, unusable evidence and direct table writes are rejected",
  );

  const supplied = await a.db("rpc/create_candidate_draft", {
    method: "POST",
    body: JSON.stringify({
      p_tenant_id: a.tenantId,
      p_run_id: draftRunId,
      p_candidate_id: ids.excluded,
      p_offer_version_id: offerA,
      p_body: "Uydurma cümle",
      p_claims: [
        {
          text: "Uydurma cümle",
          observation_id: sources.excluded[0].observation.id,
        },
      ],
    }),
  });
  assert.equal(supplied.status, 404);
  assert.equal(supplied.body.code, "PGRST202");
  assert.equal(draftCount(), "2");

  const attemptFunction = `
    create function pg_temp.attempt(statements text[]) returns text
    language plpgsql as $$
    declare statement text;
    begin
      foreach statement in array statements loop execute statement; end loop;
      set constraints all immediate;
      raise exception 'accepted';
    exception when others then return sqlerrm;
    end;
    $$;
  `;
  const attempt = (...statements) =>
    stack.sql(
      `${attemptFunction} select pg_temp.attempt(array[${statements.map((statement) => `$s$${statement}$s$`).join(", ")}]);`,
    );
  const insertClaim = (position, subject, candidate, observation, text) =>
    `insert into public.research_draft_claim (tenant_id, draft_id, position, subject, run_id, candidate_id, offer_version_id, observation_id, text)
     values ('${a.tenantId}', '${draftId}', ${position}, '${subject}', '${draftRunId}', '${candidate}', '${offerA}', ${observation ? `'${observation}'` : "null"}, $t$${text}$t$)`;
  const real = sources.usable[0];
  assert.equal(
    attempt(
      insertClaim(
        9,
        "company",
        ids.usable,
        real.observation.id,
        "Uydurma cümle",
      ),
    ),
    "draft_claim_not_grounded",
  );
  assert.equal(
    attempt(
      insertClaim(9, "offer", ids.usable, null, "Uydurma teklif cümlesi"),
    ),
    "draft_claim_not_grounded",
  );
  assert.equal(
    attempt(
      insertClaim(
        9,
        "company",
        ids.usable,
        sources.race[0].observation.id,
        sources.race[0].excerpt,
      ),
    ),
    "draft_claim_not_grounded",
  );
  assert.equal(
    attempt(
      insertClaim(
        9,
        "company",
        ids.usable,
        sources.usable[2].observation.id,
        "Eski pazar notu.",
      ),
    ),
    "draft_claim_not_grounded",
  );
  assert.equal(
    attempt(
      insertClaim(
        9,
        "company",
        ids.usable,
        sources.usable[3].observation.id,
        "WhatsApp kanalımız yok.",
      ),
    ),
    "draft_claim_not_grounded",
  );
  assert.equal(
    attempt(
      `update public.research_draft_claim set text = 'Uydurma' where tenant_id = '${a.tenantId}' and draft_id = '${draftId}' and position = 1`,
    ),
    "draft_claim_immutable",
  );
  const draftScope = `tenant_id = '${a.tenantId}' and id = '${draftId}'`;
  const claimScope = `tenant_id = '${a.tenantId}' and draft_id = '${draftId}'`;
  const deleteFirstClaim = `delete from public.research_draft_claim where ${claimScope} and position = 1`;
  assert.equal(
    attempt(
      `update public.research_draft set subject = 'Başka konu' where ${draftScope}`,
    ),
    "draft_not_rendered_from_claims",
  );
  assert.equal(
    attempt(
      `update public.research_draft set body = 'Başka gövde' where ${draftScope}`,
    ),
    "draft_not_rendered_from_claims",
  );
  assert.equal(
    attempt(
      insertClaim(9, "company", ids.usable, real.observation.id, real.excerpt),
    ),
    "draft_not_rendered_from_claims",
  );
  assert.equal(attempt(deleteFirstClaim), "draft_not_rendered_from_claims");
  assert.equal(
    attempt(
      `update public.research_draft set body = public.render_draft_body(
        'Örnek Taslak Atölyesi', 'Randevu Talebi A', array[$t$${sources.usable[1].excerpt}$t$],
        'Randevu taleplerini WhatsApp üzerinden düzenler.') where ${draftScope}`,
      deleteFirstClaim,
    ),
    "accepted",
  );
  assert.equal(
    attempt(
      `delete from public.research_draft_claim where ${claimScope}`,
      `delete from public.research_draft where ${draftScope}`,
    ),
    "accepted",
  );
  const forged = (body, withClaims = true) => [
    `insert into public.research_draft (tenant_id, id, run_id, candidate_id, offer_version_id, subject, body, generation_method, data_origin)
     values ('${a.tenantId}', '${draftUuid(50)}', '${draftRunId}', '${ids.excluded}', '${offerA}', 'Randevu Talebi A hakkında kısa bir not', ${body}, 'template', 'synthetic')`,
    ...(withClaims
      ? [
          `insert into public.research_draft_claim (tenant_id, draft_id, position, subject, run_id, candidate_id, offer_version_id, observation_id, text)
           values ('${a.tenantId}', '${draftUuid(50)}', 1, 'company', '${draftRunId}', '${ids.excluded}', '${offerA}', '${sources.excluded[0].observation.id}', $t$${sources.excluded[0].excerpt}$t$),
                  ('${a.tenantId}', '${draftUuid(50)}', 2, 'offer', '${draftRunId}', '${ids.excluded}', '${offerA}', null, 'Randevu taleplerini WhatsApp üzerinden düzenler.')`,
        ]
      : []),
  ];
  assert.equal(
    attempt(...forged("$t$Uydurma gövde$t$")),
    "draft_not_rendered_from_claims",
  );
  assert.equal(
    attempt(...forged("$t$Uydurma gövde$t$", false)),
    "draft_not_rendered_from_claims",
  );
  assert.equal(
    attempt(
      ...forged(
        `public.render_draft_body('Örnek Dışlanan Kayıt', 'Randevu Talebi A', array[$t$${sources.excluded[0].excerpt}$t$], 'Randevu taleplerini WhatsApp üzerinden düzenler.')`,
      ),
    ),
    "accepted",
  );
  assert.equal(
    attempt(
      `insert into public.research_draft (tenant_id, id, run_id, candidate_id, offer_version_id, subject, body, generation_method, data_origin)
       values ('${a.tenantId}', '${draftUuid(51)}', '${draftRunId}', '${ids.excluded}', '${b.body.p_offer_version_id}', 's', 'b', 'template', 'synthetic')`,
    ).startsWith("insert or update on table"),
    true,
  );
  assert.equal(draftCount(), "2");
  assert.equal(claimCount(), "8");
  assert.equal(
    stack.sql(
      `select text from public.research_draft_claim where draft_id = '${draftId}' and position = 1;`,
    ),
    "Seanslarımız randevuyla yapılır.",
  );
  console.log(
    "✓ The transaction keeps the stored draft and its claims consistent after inserts, updates and deletes",
  );

  stack.sql(`
    update public.research_observation
    set observation = jsonb_set(observation, '{observedAt}', to_jsonb((observation->>'observedAt')::numeric - ${31 * day}))
    where observation->>'id' = '${sources.usable[0].observation.id}';
  `);
  assert.deepEqual(await createDraft(a, ids.usable), {
    status: 200,
    body: { draft_id: draftId, created: false },
  });
  assert.equal(
    (await a.db(`research_draft?select=body&id=eq.${draftId}`)).body[0].body,
    draft.body,
  );
  console.log(
    "✓ Evidence that expires after creation leaves the stored draft unchanged for the app to flag",
  );

  const revise = (workspace, overrides = {}) =>
    workspace.db("rpc/revise_candidate_draft", {
      method: "POST",
      body: JSON.stringify({
        p_tenant_id: workspace.tenantId,
        p_draft_id: draftId,
        p_expected_revision: 1,
        p_subject_style: "meeting",
        p_closing_style: "details",
        p_positions: [2],
        ...overrides,
      }),
    });
  rejected(await revise(b), 404, "draft_not_found");
  rejected(
    await revise(b, { p_tenant_id: a.tenantId }),
    404,
    "workspace_not_found",
  );
  rejected(await revise(a, { p_positions: [2, 2] }), 422, "invalid_draft_edit");
  rejected(await revise(a, { p_positions: [3] }), 422, "invalid_draft_edit");
  rejected(
    await revise(a, { p_positions: [1, 2] }),
    422,
    "draft_evidence_required",
  );
  const edits = await Promise.all([revise(a), revise(a)]);
  assert.deepEqual(edits.map(({ status }) => status).sort(), [200, 409]);
  assert.deepEqual(edits.find(({ status }) => status === 200).body, {
    revision: 2,
  });
  rejected(
    edits.find(({ status }) => status === 409),
    409,
    "draft_version_conflict",
  );
  const [edited] = (
    await a.db(
      `research_draft?select=revision,body,subject,selected_positions&id=eq.${draftId}`,
    )
  ).body;
  assert.equal(edited.revision, 2);
  assert.equal(edited.subject, "Randevu Talebi A için görüşme önerisi");
  assert.deepEqual(edited.selected_positions, [2]);
  assert.ok(edited.body.includes(sources.usable[1].excerpt));
  assert.ok(!edited.body.includes(sources.usable[0].excerpt));
  assert.ok(
    edited.body.includes(
      "Dilerseniz ayrıntıları kısa bir görüşmede paylaşabilirim.",
    ),
  );
  assert.equal(claimCount(), "8");
  console.log(
    "✓ Draft revision is tenant-scoped, uses current original claims and rejects simultaneous stale writes",
  );
}

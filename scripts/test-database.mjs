import assert from "node:assert/strict";
import { once } from "node:events";
import { createInterface } from "node:readline";
import { setTimeout } from "node:timers/promises";

const offerVersions = [
  "7a200000-0000-4000-8000-000000000001",
  "7a200000-0000-4000-8000-000000000002",
];

async function raceAdmission(stack, body, start, requests) {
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
          and query like '%start_analysis_run%';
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
    "20261211000000\n20261211000100\n20261211000200\n20261211000300",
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
}

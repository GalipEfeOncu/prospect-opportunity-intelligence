"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { regionName } from "./fields";

type OfferChoice = {
  id: string;
  name: string;
  version: number;
  regions: readonly string[];
};
const steps = ["Teklif", "Pazar ve sınırlar", "Özet"];

export function ResearchForm({
  offers,
  initialOffer,
  remaining,
}: {
  offers: readonly [OfferChoice, ...OfferChoice[]];
  initialOffer?: string;
  remaining: number;
}) {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [offer, setOffer] = useState(
    offers.find(({ id }) => id === initialOffer) ?? offers[0],
  );
  const [region, setRegion] = useState(offer.regions[0]);
  const [target, setTarget] = useState("1");
  const [maxAnalyses, setMaxAnalyses] = useState(
    String(Math.max(1, Math.min(2, remaining))),
  );
  const [minFit, setMinFit] = useState("70");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const shouldFocus = useRef(false);
  const lastRequest = useRef<{ body: string; key: string } | null>(null);
  const inFlight = useRef(false);
  const tooMany = Number(maxAnalyses) > remaining;
  const max = Math.max(1, Math.min(20, remaining));

  useEffect(() => {
    if (shouldFocus.current) heading.current?.focus();
  }, [step]);

  function move(next: number) {
    shouldFocus.current = true;
    setError("");
    setStep(next);
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (step < 2) {
      if (step === 1 && Number(target) > Number(maxAnalyses)) {
        setError("Hedef sonuç sayısı analiz tavanını aşamaz.");
        event.currentTarget.querySelector<HTMLInputElement>("#target")?.focus();
        return;
      }
      move(step + 1);
      return;
    }
    if (inFlight.current || tooMany) return;
    const body = JSON.stringify({
      offer_version_id: offer.id,
      mode: "discovery",
      sector: "appointments",
      region,
      target_count: Number(target),
      min_fit: Number(minFit),
      max_analyses: Number(maxAnalyses),
    });
    if (lastRequest.current?.body !== body)
      lastRequest.current = { body, key: crypto.randomUUID() };
    inFlight.current = true;
    setSaving(true);
    setError("");
    try {
      const response = await fetch("/api/v1/analysis-runs", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Idempotency-Key": lastRequest.current.key,
        },
        body,
      });
      const result = (await response.json()) as {
        message?: string;
        run_id?: string;
      };
      if (!response.ok || !result.run_id) {
        setError(result.message ?? "Araştırma başlatılamadı.");
        return;
      }
      router.push(`/research/${result.run_id}`);
      router.refresh();
    } catch {
      setError("Bağlantı kesildi. Aynı bilgilerle tekrar deneyebilirsin.");
    } finally {
      inFlight.current = false;
      setSaving(false);
    }
  }

  return (
    <>
      <ol className="form-steps" aria-label="Araştırma adımları">
        {steps.map((title, index) => (
          <li key={title} aria-current={step === index ? "step" : undefined}>
            <span>{index + 1}</span>
            {title}
          </li>
        ))}
      </ol>
      <form onSubmit={submit} className="stacked-form">
        <section className="panel form-section">
          <h2 tabIndex={-1} ref={heading}>
            {
              [
                "Teklif seç",
                "Pazarı ve analiz sınırını belirle",
                "Göndermeden önce kontrol et",
              ][step]
            }
          </h2>
          {step === 0 && (
            <label className="field">
              <span>Teklif</span>
              <select
                value={offer.id}
                onChange={(event) => {
                  const selection = offers.find(
                    ({ id }) => id === event.target.value,
                  );
                  if (selection) {
                    setOffer(selection);
                    setRegion(selection.regions[0]);
                  }
                }}
              >
                {offers.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.name} · Sürüm {item.version}
                  </option>
                ))}
              </select>
            </label>
          )}
          {step === 1 && (
            <>
              <dl className="form-meta">
                <div>
                  <dt>Sektör</dt>
                  <dd>Randevulu işletmeler</dd>
                </div>
              </dl>
              <label className="field">
                <span>Bölge</span>
                <select
                  value={region}
                  onChange={(event) => setRegion(event.target.value)}
                >
                  {offer.regions.map((id) => (
                    <option key={id} value={id}>
                      {regionName(id)}
                    </option>
                  ))}
                </select>
              </label>
              <div className="field-grid">
                <label className="field">
                  <span>Hedef sonuç sayısı</span>
                  <input
                    id="target"
                    type="number"
                    min={1}
                    max={max}
                    required
                    value={target}
                    onChange={(event) => setTarget(event.target.value)}
                  />
                </label>
                <label className="field">
                  <span>Analiz tavanı</span>
                  <input
                    type="number"
                    min={1}
                    max={max}
                    required
                    value={maxAnalyses}
                    onChange={(event) => setMaxAnalyses(event.target.value)}
                  />
                </label>
              </div>
              <label className="field score-field">
                <span>En düşük uygunluk puanı</span>
                <input
                  type="number"
                  min={0}
                  max={100}
                  required
                  value={minFit}
                  onChange={(event) => setMinFit(event.target.value)}
                />
              </label>
              <p>
                Kalan {remaining} analiz hakkı. Analiz tavanı, araştırma için
                ayrılacak üst sınırdır.
              </p>
            </>
          )}
          {step === 2 && (
            <>
              <dl className="facts">
                <div>
                  <dt>Teklif</dt>
                  <dd>
                    {offer.name} · Sürüm {offer.version}
                  </dd>
                </div>
                <div>
                  <dt>Bölge</dt>
                  <dd>{regionName(region)}</dd>
                </div>
                <div>
                  <dt>Hedef sonuç</dt>
                  <dd>{target}</dd>
                </div>
                <div>
                  <dt>En düşük uygunluk puanı</dt>
                  <dd>{minFit} / 100</dd>
                </div>
                <div>
                  <dt>Ayrılacak analiz hakkı</dt>
                  <dd>{maxAnalyses}</dd>
                </div>
              </dl>
              <p>Bu araştırma örnek verilerle çalışır.</p>
              {tooMany && (
                <p className="notice" role="alert">
                  Bu araştırma için yeterli analiz hakkın yok.
                </p>
              )}
            </>
          )}
        </section>
        {error && (
          <p className="notice" role="alert">
            {error}
          </p>
        )}
        <div className="actions">
          {step ? (
            <button
              className="secondary"
              type="button"
              disabled={saving}
              onClick={() => move(step - 1)}
            >
              Geri
            </button>
          ) : (
            <Link className="button secondary" href="/research">
              Vazgeç
            </Link>
          )}
          <button type="submit" disabled={saving || (step === 2 && tooMany)}>
            {step < 2
              ? "Devam et"
              : saving
                ? "Başlatılıyor…"
                : "Araştırmayı başlat"}
          </button>
        </div>
      </form>
    </>
  );
}

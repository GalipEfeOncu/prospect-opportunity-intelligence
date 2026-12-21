"use client";

import type { OfferVersion } from "@prospect/domain";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, useState, type FormEvent } from "react";
import { regions } from "./fields";

export function OfferForm({ offer }: { offer?: OfferVersion }) {
  const router = useRouter();
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const inFlight = useRef(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (inFlight.current) return;
    const form = new FormData(event.currentTarget);
    const price = (name: string) =>
      form.get(name) === "" ? null : Number(form.get(name));
    const selectedRegions = form.getAll("regions");
    if (!selectedRegions.length) {
      setError("En az bir bölge seç.");
      event.currentTarget
        .querySelector<HTMLInputElement>('input[name="regions"]')
        ?.focus();
      return;
    }
    inFlight.current = true;
    setSaving(true);
    setError("");
    try {
      const response = await fetch(
        offer ? `/api/v1/offers/${offer.offerId}` : "/api/v1/offers",
        {
          method: offer ? "PATCH" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: form.get("name"),
            problem: form.get("problem"),
            regions: selectedRegions,
            exclusion: form.get("exclusion"),
            price_min: price("price_min"),
            price_max: price("price_max"),
            expected_version: offer?.version,
          }),
        },
      );
      const result = (await response.json()) as {
        message?: string;
        version_id?: string;
      };
      if (!response.ok || !result.version_id) {
        setError(result.message ?? "Teklif kaydedilemedi. Tekrar dene.");
        return;
      }
      router.push(`/research/new?offer=${result.version_id}`);
      router.refresh();
    } catch {
      setError("Teklif kaydedilemedi. Bağlantıyı kontrol edip tekrar dene.");
    } finally {
      inFlight.current = false;
      setSaving(false);
    }
  }

  return (
    <form className="stacked-form" onSubmit={submit}>
      <section className="panel form-section">
        <h2>Hizmet bilgileri</h2>
        <p>Bu demoda kurmaca teklif bilgileri kullan.</p>
        <label className="field">
          <span>Teklif adı</span>
          <input
            name="name"
            required
            maxLength={120}
            defaultValue={offer?.name}
          />
        </label>
        <label className="field">
          <span>Çözdüğü sorun</span>
          <textarea
            name="problem"
            rows={3}
            required
            maxLength={480}
            defaultValue={offer?.problemSolved}
          />
        </label>
        <dl className="form-meta">
          <div>
            <dt>Hizmet türü</dt>
            <dd>Randevu talebi toplama</dd>
          </div>
          <div>
            <dt>İletişim kanalı</dt>
            <dd>WhatsApp</dd>
          </div>
        </dl>
        <fieldset className="option-group">
          <legend>Bölgeler</legend>
          <div className="checkbox-row">
            {Object.entries(regions).map(([id, name]) => (
              <label key={id} className="check-option">
                <input
                  name="regions"
                  type="checkbox"
                  value={id}
                  defaultChecked={offer?.regions.includes(id) ?? false}
                />
                {name}
              </label>
            ))}
          </div>
        </fieldset>
        <label className="field">
          <span>
            Hariç tuttuğun durum <small>İsteğe bağlı</small>
          </span>
          <input
            name="exclusion"
            maxLength={240}
            defaultValue={offer?.exclusions[0]?.description}
          />
        </label>
        <fieldset className="option-group">
          <legend>
            Fiyat aralığı (TL) <small>İsteğe bağlı</small>
          </legend>
          <div className="field-grid">
            <label className="field">
              <span>En düşük fiyat</span>
              <input
                name="price_min"
                type="number"
                min={0}
                max={1000000}
                defaultValue={
                  offer?.priceRange && offer.priceRange.minMinor / 100
                }
              />
            </label>
            <label className="field">
              <span>En yüksek fiyat</span>
              <input
                name="price_max"
                type="number"
                min={0}
                max={1000000}
                defaultValue={
                  offer?.priceRange && offer.priceRange.maxMinor / 100
                }
              />
            </label>
          </div>
        </fieldset>
      </section>
      {error && (
        <p className="notice" role="alert">
          {error}
        </p>
      )}
      <div className="actions">
        <Link className="button secondary" href="/offers">
          Vazgeç
        </Link>
        <button type="submit" disabled={saving}>
          {saving
            ? "Kaydediliyor…"
            : offer
              ? "Yeni sürümü kaydet"
              : "Teklifi kaydet"}
        </button>
      </div>
    </form>
  );
}

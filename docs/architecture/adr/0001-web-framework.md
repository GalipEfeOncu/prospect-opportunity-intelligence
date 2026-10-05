# ADR 0001: Web framework

- Status: accepted
- Date: 2026-10-05
- Owner: proje yürütücüsü
- Scope: geliştirme tasarımı; production/sağlayıcı hesabı onayı değildir.
- History: Önceki öneri 2026-10-05 ürün düzenlemesiyle geliştirme kararı olarak güncellendi; eski metin accepted değildi.

## Context

Tek geliştirici, uygulama ekranları ve ileride ürün tanıtım sayfaları.

## Options considered

Next.js App Router; Vite SPA; Astro + ayrı uygulama.

## Decision

Next.js App Router + React + TypeScript strict. Node runtime; uzun analiz route içinde çalışmaz. UI için Tailwind CSS ve yalnız gereken erişilebilir shadcn/ui bileşenleri, özel tasarım tokenları. Sürümler M1 kurulumunda güncel kararlı uyumluluk kontrolüyle tam pinlenir.

## Consequences

Aynı dilde ekran/API; framework öğrenme yükü var. Genel dashboard şablonu kopyalanmaz.

## Rollback

Domain paketini koruyup Vite/ayrı APIye taşı.

## Revisit trigger

Ölçülen runtime sorunu, bakım maliyeti veya bağımsız istemci ihtiyacı.

## Evidence

[Ürün kapsamı](../../product/mvp.md), [kaynak ve teknoloji araştırması](../../research/implementation-decisions-2026-10-05.md). Ölçüm/hesap onayı henüz yok.

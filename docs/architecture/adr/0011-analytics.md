# ADR 0011: Minimal ürün ölçümü

- Status: accepted
- Date: 2026-10-05
- Owner: proje yürütücüsü
- Scope: geliştirme tasarımı; production/sağlayıcı hesabı onayı değildir.
- History: Önceki öneri 2026-10-05 ürün düzenlemesiyle geliştirme kararı olarak güncellendi; eski metin accepted değildi.

## Context

Tekrar kullanım ve taslak değeri ölçülmeli.

## Options considered

Birinci taraf olaylar; PostHog; session replay; hiçbir ölçüm yok.

## Decision

PostgreSQLde research_started/completed, evidence_opened, candidate_selected/rejected, draft_created/copied, export_completed. İçerik ve tuş kaydı yok. Olay sıklığını sınırla; deletion kapsamına dahil et.

## Consequences

Az veri; dashboarddan çok araştırma sorusuna göre sorgu. Seçim satış değildir.

## Rollback

Olay yazmayı kapat ve politika gereği sil.

## Revisit trigger

Somut funnel ihtiyacı minimal kayıtla çözülemiyorsa.

## Evidence

[Ürün kapsamı](../../product/mvp.md), [kaynak ve teknoloji araştırması](../../research/implementation-decisions-2026-10-05.md). Ölçüm/hesap onayı henüz yok.

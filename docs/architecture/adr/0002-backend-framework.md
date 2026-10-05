# ADR 0002: Modüler monolit

- Status: accepted
- Date: 2026-10-05
- Owner: proje yürütücüsü
- Scope: geliştirme tasarımı; production/sağlayıcı hesabı onayı değildir.
- History: Önceki öneri 2026-10-05 ürün düzenlemesiyle geliştirme kararı olarak güncellendi; eski metin accepted değildi.

## Context

API, iş akışı ve puan kurallarının sorumlulukları ayrılmalı.

## Options considered

Next route handlers; ayrı Fastify/Nest/Hono; mikroservisler.

## Decision

Tek repo, modüler monolit. İnce Next route handlers → application services → domain/provider arayüzleri. Worker aynı paketleri kullanır. Domain HTTP, DB veya model SDKsi import etmez.

## Consequences

Birlikte sürümleme, daha az operasyon; web/worker dağıtım sınırı görev süresinden kaynaklanır, ayrı ürün servisi değil.

## Rollback

Uygulama servislerini ayrı HTTP sunucusuna çıkar; domaini değiştirme.

## Revisit trigger

Ölçülen bağımsız ölçek veya izolasyon gereksinimi.

## Evidence

[Ürün kapsamı](../../product/mvp.md), [kaynak ve teknoloji araştırması](../../research/implementation-decisions-2026-10-05.md). Ölçüm/hesap onayı henüz yok.

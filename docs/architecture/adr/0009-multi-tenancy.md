# ADR 0009: Tenant izolasyonu

- Status: accepted
- Date: 2026-10-05
- Owner: proje yürütücüsü
- Scope: geliştirme tasarımı; production/sağlayıcı hesabı onayı değildir.
- History: Önceki öneri 2026-10-05 ürün düzenlemesiyle geliştirme kararı olarak güncellendi; eski metin accepted değildi.

## Context

Ajansın teklif/aday/kanıtları diğer ajansa görünmemeli.

## Options considered

Ortak DB+RLS; tenant başına şema/DB; global firma cache.

## Decision

Ortak PostgreSQL, tenant_id, RLS ve sunucu membership kontrolleri. Tenant içeren composite FK. Worker görevdeki tenantı DBden doğrular; service-role bypassa güvenilmez. Tenantlar arası şirket/kanıt cache yok.

## Consequences

Az operasyon; negatif erişim testleri zorunlu. Silme task ve türetilmiş kayıtları da kapsar.

## Rollback

Önce erişimi durdur/policy sıkılaştır; RLSyi genel erişime açma. Gerekirse tenantı ayrı DBye aktar.

## Revisit trigger

Sözleşme/bölge veya ölçülen izolasyon gereksinimi.

## Evidence

[Ürün kapsamı](../../product/mvp.md), [kaynak ve teknoloji araştırması](../../research/implementation-decisions-2026-10-05.md). Ölçüm/hesap onayı henüz yok.

# ADR 0004: Uzun işler

- Status: accepted
- Date: 2026-10-05
- Owner: proje yürütücüsü
- Scope: geliştirme tasarımı; production/sağlayıcı hesabı onayı değildir.
- History: Önceki öneri 2026-10-05 ürün düzenlemesiyle geliştirme kararı olarak güncellendi; eski metin accepted değildi.

## Context

Keşif/tarama API süresini aşar; tekrarlar çift tüketim yaratabilir.

## Options considered

Trigger.dev; Inngest; BullMQ/Redis; senkron HTTP.

## Decision

JobScheduler arayüzü; M1 sentetik yerel adaptör, M2 Trigger.dev Node task. DB analysis_run ve job_outbox doğruluk kaynağı. Outbox → idempotent enqueue → lease/attempt numaralı adımlar. SDK tekrarları ile uygulama tekrarları tek toplam bütçeyi paylaşır.

## Consequences

İş devamlılığı; ek sağlayıcı. SDK tek başına tam bir kez işleme garantisi değildir.

## Rollback

Bekleyen outboxı durdur, kanonik DB durumunu koru, adaptörü değiştir.

## Revisit trigger

Runtime/egress kontrolleri uygulanamazsa veya maliyet/retention uygun değilse.

## Evidence

[Ürün kapsamı](../../product/mvp.md), [kaynak ve teknoloji araştırması](../../research/implementation-decisions-2026-10-05.md). Ölçüm/hesap onayı henüz yok.

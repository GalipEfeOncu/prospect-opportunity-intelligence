# ADR 0010: İzleme ve gider defteri

- Status: accepted
- Date: 2026-10-05
- Owner: proje yürütücüsü
- Scope: geliştirme tasarımı; production/sağlayıcı hesabı onayı değildir.
- History: Önceki öneri 2026-10-05 ürün düzenlemesiyle geliştirme kararı olarak güncellendi; eski metin accepted değildi.

## Context

Başarısız işler ve değişken maliyet açıklanmalı.

## Options considered

Sadece sağlayıcı logları; JSON+usage ledger; ilk günden büyük monitoring sistemi.

## Decision

M1 structured JSON log + DB usage ledger + correlation ID. M2 OpenTelemetry trace bağlamı. Sentry exporter yalnız hata tanısı ihtiyacı ve veri koşulları netleşince. Raw HTML/prompt/kişisel veri loglama yok.

## Consequences

Basit başlayıp gerçek ölçümle büyür; exporter başlangıç zorunluluğu değil.

## Rollback

Exporterları kapat, minimal ledger ve hata kodlarını koru.

## Revisit trigger

Tanılamada ölçülmüş eksik veya yeni veri bölgesi gereksinimi.

## Evidence

[Ürün kapsamı](../../product/mvp.md), [kaynak ve teknoloji araştırması](../../research/implementation-decisions-2026-10-05.md). Ölçüm/hesap onayı henüz yok.

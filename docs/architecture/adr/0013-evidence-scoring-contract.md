# ADR 0013: Kanıt ve uygunluk sözleşmesi

- Status: accepted
- Date: 2026-10-05
- Owner: proje yürütücüsü
- Scope: geliştirme tasarımı; production/sağlayıcı hesabı onayı değildir.
- History: Yeni karar; 2026-10-05 kullanıcı yönlendirmesi kapsamında.

## Context

Kullanıcı eşik üstü sonuç ister; olasılık yanılsaması önlenmeli.

## Options considered

Modelin serbest puanı; sabit kurallar; eğitilmiş satın alma tahmini.

## Decision

Sürüm kontrollü deterministik service-fit puanı 0–100; coverage/güven ayrı. Unknown puan kazandırmaz. Gözlem→katkı→gerekçe→taslak claim referansı. Taslak kuralları ve scoring.md sözleşmesi zorunlu.

## Consequences

Satış ihtimali kalibre edilmez; ağırlıklar deney hipotezi. Şema değişirse migration/API sürüm notu.

## Rollback

Eski rubriği mevcut runlarda koru; yeni çalışmalarda önceki sürüme dön.

## Revisit trigger

Held-out hata analizi veya kullanıcı seçimi rubriğin faydasızlığını gösterirse.

## Evidence

[Ürün kapsamı](../../product/mvp.md), [kaynak ve teknoloji araştırması](../../research/implementation-decisions-2026-10-05.md). Ölçüm/hesap onayı henüz yok.

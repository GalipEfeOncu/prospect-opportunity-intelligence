# ADR 0018: Saklama ve silme

- Status: accepted
- Date: 2026-10-05
- Owner: proje yürütücüsü
- Scope: geliştirme tasarımı; production/sağlayıcı hesabı onayı değildir.
- History: Yeni karar; 2026-10-05 kullanıcı yönlendirmesi kapsamında.

## Context

Kanıtı göstermek ile gereksiz içerik saklamamak dengelenmeli.

## Options considered

Tüm HTMLyi sakla; yalnız URL; minimal olgu/izinli excerpt.

## Decision

Ham HTML bellekte, fixturelar sentetik. İzinli snippet+metadata 90 gün, operasyon logları 14 gün, davranış olayları 90 gün başlangıç mühendislik varsayımları. Daha kısa kaynak koşulu öncelikli. Kanıt freshness eşiği 30 gün; stale puan eşik listesine girmez. Muhasebe kayıtları için süre M4 hukuki kararı, 90 gün uygulanmaz.

## Consequences

Süreler kanuni süre iddiası değil; gerçek veri öncesi doğrulanır. Backup expiry ayrı envanterde.

## Rollback

Yeni toplama kapat, silme işini sürdür; yalnız süre uzatarak hukuki sorun çözme.

## Revisit trigger

Kaynak/işleme şartı, kullanıcı ihtiyacı veya denetim bulgusu değişince.

## Evidence

[Ürün kapsamı](../../product/mvp.md), [kaynak ve teknoloji araştırması](../../research/implementation-decisions-2026-10-05.md). Ölçüm/hesap onayı henüz yok.

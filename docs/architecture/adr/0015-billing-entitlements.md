# ADR 0015: Ödeme ile kullanım hakkını ayır

- Status: accepted
- Date: 2026-10-05
- Owner: proje yürütücüsü
- Scope: geliştirme tasarımı; production/sağlayıcı hesabı onayı değildir.
- History: Yeni karar; 2026-10-05 kullanıcı yönlendirmesi kapsamında.

## Context

Şirket yok; demo yapılabilir, tahsilat koşulları belirsiz.

## Options considered

MoR (Lemon Squeezy/Paddle); yerel POS; ödeme linki; yalnız ücretsiz demo.

## Decision

M1de ücretsiz demo + ayrı entitlement/usage ledger. M4 için Lemon Squeezy öncelikli başvuru adayı, Paddle alternatif; kabul/vergi/payout teyidi olmadan live ödeme yok. iyzico Link entegrasyon/abonelik yerine geçti varsayılmaz. Önce sabit kota, overage ve otomatik top-up kapalı.

## Consequences

MoR dolaylı vergi/checkout rolü üstlenebilir; yerel gelir vergisi ve belge sorumluluğunu kendiliğinden çözmez.

## Rollback

Checkout flag kapat; mevcut hak ve muhasebe kayıtlarını koru, ödeme uzlaştırması yap.

## Revisit trigger

Satıcı/ürün reddi, sözleşme/komisyon veya Türk kullanıcı ödeme deneyimi sorunları.

## Evidence

[Ürün kapsamı](../../product/mvp.md), [kaynak ve teknoloji araştırması](../../research/implementation-decisions-2026-10-05.md). Ölçüm/hesap onayı henüz yok.

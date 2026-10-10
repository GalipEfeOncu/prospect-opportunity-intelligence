# ADR 0007: Yerel, demo ve ticari ortamlar

- Status: superseded
- Superseded by: [0021](0021-zero-provider-cost-demo.md) — 2026-10-07; aşağıdaki karar tarihsel kayıttır, güncel uygulama talimatı değildir.
- Date: 2026-10-05
- Owner: proje yürütücüsü
- Scope: geliştirme tasarımı; production/sağlayıcı hesabı onayı değildir.
- History: Önceki öneri 2026-10-05 ürün düzenlemesiyle geliştirme kararı olarak güncellendi; eski metin accepted değildi.

## Context

Öğrenme ücretsiz başlayabilir; ticari host koşulları farklıdır.

## Options considered

Vercel; Render/Cloudflare; VPS.

## Decision

Önce yerel. Seçilen hosted topoloji Vercel web + Trigger.dev görev + Supabase DB. Vercel Hobby yalnız koşulları uygun kişisel/ticari olmayan demo; ticari pilot için uygun ücretli plan değerlendirilir. Production yayın ayrıca yetki ve M4 ister.

## Consequences

Düşük operasyon; üç sağlayıcının veri/maliyet koşulları var. Ücretsiz planı ticari kullanım izni sayma.

## Rollback

Node uyumlu hosta taşı, domain/SQL kontratını koru.

## Revisit trigger

Toplam fatura, bölge, güvenli egress veya işletim ihtiyacı değişince.

## Evidence

[Ürün kapsamı](../../product/mvp.md), [kaynak ve teknoloji araştırması](../../research/implementation-decisions-2026-10-05.md). Ölçüm/hesap onayı henüz yok.

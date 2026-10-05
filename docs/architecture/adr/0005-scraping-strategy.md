# ADR 0005: Güvenli sayfa toplama

- Status: accepted
- Date: 2026-10-05
- Owner: proje yürütücüsü
- Scope: geliştirme tasarımı; production/sağlayıcı hesabı onayı değildir.
- History: Önceki öneri 2026-10-05 ürün düzenlemesiyle geliştirme kararı olarak güncellendi; eski metin accepted değildi.

## Context

Dış URL saldırı, eksik içerik ve lisans riski taşır.

## Options considered

Crawlee/Cheerio HTTP; her sayfada Playwright; Apify; veri sağlayıcı.

## Decision

Önce sentetik HTML. M2de izinli kaynaklarda Crawlee/Cheerio HTTP-first; güvenli fetch transport DNS/IP ve redirect kontrollerini bağlantıda uygular. Browser fallback ayrı flag, varsayılan kapalı; tüm alt isteklerde ağ izolasyonu kanıtlanmadan açılmaz. Detay: source-register ve threat-model.

## Consequences

Düşük iş yükü, eksik dinamik içerik unknown olur. Crawlee kullanmak SSRFyi otomatik çözmez.

## Rollback

Kaynağı veya canlı fetchi kapat; fixture/manual incelemeye dön.

## Revisit trigger

Kapsama sorunu ölçülürse; browserın güvenli/yararlı/maliyetli olup olmadığı test edilirse.

## Evidence

[Ürün kapsamı](../../product/mvp.md), [kaynak ve teknoloji araştırması](../../research/implementation-decisions-2026-10-05.md). Ölçüm/hesap onayı henüz yok.

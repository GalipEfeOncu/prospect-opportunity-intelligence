# ADR 0014: Sınırlı aday keşfi

- Status: accepted
- Date: 2026-10-05
- Owner: proje yürütücüsü
- Scope: geliştirme tasarımı; production/sağlayıcı hesabı onayı değildir.
- History: Yeni karar; 2026-10-05 kullanıcı yönlendirmesi kapsamında.

## Context

Ürünün değerinde aday bulmak var; geniş firma veri tabanı gerekmiyor.

## Options considered

Brave API; arama sayfası scraping; Google Maps; kullanıcı domainleri; lisanslı yerel dizin.

## Decision

SearchProvider arayüzü. Brave ilk değerlendirme adayı; saklama/gösterim hakkı netleşmeden live adapter kapalı. Search query/result provenance ve domain entity match. Alternatif manuel domain teknik testi ilerletir, keşfin yerine ürün kararı olmaz. Google Maps kalıcı dizin kaynağı seçilmedi.

## Consequences

Türkiye kapsaması ve rights bilinmiyor; aday sayısı garanti değil. Arama motoru üçüncü taraf içeriğe lisans vermez.

## Rollback

Discovery flag kapat, açık fallback göster, ücretli otomatik alternatif başlatma.

## Revisit trigger

Yazılı rights red/uyumsuzluk, düşük kapsama veya maliyet.

## Evidence

[Ürün kapsamı](../../product/mvp.md), [kaynak ve teknoloji araştırması](../../research/implementation-decisions-2026-10-05.md). Ölçüm/hesap onayı henüz yok.

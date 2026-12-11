# Teklif, kanıt ve puanlama

Domain, ürünün iş kurallarının tutulduğu TypeScript paketidir. B2'de teklifin sürümünü ve gözlemleri alıp uygunluk hesabını döndürür. Doğrudan çalışma zamanı bağımlılığı yoktur.

| Sözleşme | Görevi |
| --- | --- |
| [`createOfferVersion`](src/offer.ts) | Onaylanmış hizmeti, koşulları ve varsa fiyat aralığını kopyalayıp dondurur. Düzenleme yeni sürümle temsil edilir. |
| [`Observation`](src/evidence.ts) | Bir adayla bağlı tek önermeyi ve kaynak izini taşır. Aynı URL'deki farklı önermeler ayrı gözlemlerdir. `observedAt` ve `expiresAt` epoch milisaniyesidir. |
| [`evaluateFit`](src/scoring.ts) | Aday kimliği, teklif sürümü, gözlemler ve değerlendirme zamanından puanı, kapsamı ve her kuralın gözlem kimliklerini üretir. Eşik varsayılanı 70. Yüksek uygunluk uygunluğu ayrıca döner. |

Geçerli bir açık karşı gözlem kapsamı artırabilir. Bilinmeyen, eski ve çelişkili gözlem katkı yapmaz. Aynı kural bir kez puan kazandırır. Eşdeğer çözüm doğrulandığında veya güvenilir önceki bulgu yeniden kontrol gerektirdiğinde talep yolu sorunu katkısı engellenir. [Ürün sözleşmesi](../../docs/product/scoring.md) · [ADR 0025](../../docs/architecture/adr/0025-domain-scoring-inputs.md)

```sh
pnpm check:domain
```

Komut biçimi, lint, tipleri, [sentetik testleri](tests/scoring.test.ts) ve ESM derlemesini kontrol eder. Geliştirme araçları mevcut workspace sürümlerini kullanır. ESLint, typescript-eslint, Prettier ve Node tipleri MIT, TypeScript Apache-2.0 lisanslıdır. B3 kalıcı kayıt ve tenant sınırını, B4 teklif formunu, B5 puanın araştırma akışına bağlanmasını kapsar.

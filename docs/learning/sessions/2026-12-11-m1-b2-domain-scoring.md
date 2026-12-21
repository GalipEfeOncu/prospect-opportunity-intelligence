# 2026-12-11 — M1 B2 teklif ve puanlama

- Aşama / ilgili iş: M1 B2, saf domain sözleşmesi ve sentetik puanlama.
- Durum: Teklif, gözlem ve değerlendirme uygulandı. Sentetik testler doğrulandı. Araştırmaya bağlama sonraki aşamalardadır.

## Ne değişti?

[Domain paketi](../../../packages/domain/README.md), teklifin sürümünü temsil eden veri yapısını ve ilk hizmet ailesinin beş puan kuralını içeriyor. Her kural puanını, gerekçesini ve bağlı gözlem kimliklerini döndürüyor.

## Yeni kavram

Deterministik bir iş kuralı aynı girdilerle aynı çıktıyı verir. Bizde teklif, kanıt, rubrik ve değerlendirme zamanı aynıysa puan aynı kalır. Gözlemlerin sırasının sonucu değiştirmediğini test ettik.

## Veri nasıl akıyor?

Onaylı teklif sürümü ve aday → kaynak izi olan gözlemler → tazelik ve doğrulama → puan katkıları, kapsam ve yüksek uygunluk kararı. Örneğin bir randevu yolu yalnızca bulunamadıysa 0 puan alır. İzinli ve güncel bir kontrolde bağlantının tekrar 404 döndüğü gözlenirse ilgili koşula 25 puan yazılabilir.

## Neden böyle?

Puanı üreten işlev ağı, veri tabanını ve sistem saatini kullanmaz. Çıkarılan olgudan kural katkısına kadar adımlar yeniden sınanabilir. Eşdeğer çözüm gözlenince eksiklik gerekçesi ve eşik listesine giriş engellenir. [ADR 0025](../../architecture/adr/0025-domain-scoring-inputs.md)

## Nasıl kontrol edildi?

- `pnpm check:domain` çıkış 0. Biçim, lint, tip, 12 sentetik test ve derleme geçti.
- Testler pozitif, bilinmeyen, çelişkili, eski ve eşdeğer çözüm vakalarını sınadı. Ayrıca teklif sürümü, kapsam, kaynak izni, aday kimliği, tekrarlar ve eşik kontrol edildi.
- `pnpm install --frozen-lockfile`, `pnpm audit --audit-level=high`, `node scripts/check-docs.mjs` ve `git diff --check` çıkış 0. Derlenmiş paketin dışa açılan işlevleri Node ile yüklendi.

## Sunumda anlatabilirsin

“Her puan bir gözleme bağlı. Kontrol edemediğimiz bir şey için puan vermiyoruz. Uygunluk ile kanıt kapsamını ayrı gösteriyoruz.”

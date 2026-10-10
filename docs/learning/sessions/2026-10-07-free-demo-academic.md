# 2026-10-07 — Ücretsiz demo ve akademik kapsam

- Aşama: M0 tasarım güncellemesi; M1 uygulama hâlâ sırada.
- Durum: belgeler ve kabul koşulları uygulandı; ücretsiz runtime veya model entegrasyonu henüz yapılmadı.

## Ne değişti?

Kullanıcının kesin tercihiyle Gemini seçeneklerden çıkarıldı. [ADR0020](../../architecture/adr/0020-ai-policy-no-gemini.md) önceki AI kararını, [ADR0021](../../architecture/adr/0021-zero-provider-cost-demo.md) ortam kararını değiştirir. Eski ADRler silinmedi; superseded işaretlendi. [Ders/bitirme kapsamı](../../academic/course-and-capstone.md) kalite sorusuna göre ayrıldı.

## Yeni kavram

Adapter, dış hizmetin yerine değiştirilebilir bağlantıdır. Demoda kendi örnek firmalarımızı okuyan parça, canlıda arama APIına giden parçayla aynı işi tanımlar. Domain kuralları ve ekranlar bu sağlayıcı ayrıntısına bağımlı olmaz.

## Veri nasıl akıyor?

Demo: kullanıcı teklifi → yerel örnek HTML → gerçek çıkarma/kanıt/puan → yerel PostgreSQL → kanıta bağlı şablon taslak. Canlıda dış veri/model adaptörleri devreye girer; güvenlik, maliyet ve yayın kontrolleri ayrıca gerekir. Firma/AI sonucu simülasyonu etiketlenir.

## Neden böyle?

Sunum kredisi biten bir servise veya sınıftaki internete bağımlı kalmaz. Ücretsiz demoda AI kalite ölçümü yapılmaz; gerçek yerel model zorunlu tutulmadı. Pahalı sağlayıcı otomatik en iyi değildir; canlı geçişte ölçüm yapılır. Mevcut bilgisayar/elektrik/ilk indirme dışındaki provider kullanım gideri sıfır hedeflenir.

## Nasıl kontrol edildi?

Supabase local ve Next.js self-hosting resmi belgeleri 2026-10-07 okundu; bu projede kurulum yapılmadı. Belge doğrulaması `node scripts/check-docs.mjs`, biçim `git diff --check`. M1de kurulum sonrası dış internet kapalı yeniden başlatma ve tam akış kanıtı gerekir. Yeni scriptler veya testler çalışırmış gibi raporlanmaz.

## Sunumda anlatabilirsin

“Ücretsiz demo ve ticari sürüm aynı ürünün farklı çalışma profilleri. Değişen veri sağlayıcılarını adaptörlerle ayırdık; puanlama ve yetkilendirmeyi ortak tuttuk. Bu kararın gerekçesini ADRde, çalıştığının kanıtını ise uygulama testlerinde tutacağız.” Kullanıcı kavrayışı henüz ölçülmedi.

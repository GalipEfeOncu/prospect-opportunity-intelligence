# İlk ürün: tekliften kanıtlı aday ve taslağa

Aşağıdaki akış MVP hedefini tanımlar. Yerel çalışma alanı, teklif sürümü ve araştırma kabulü B4'e kadar uygulanmıştır. [Uygulama durumu](implementation-backlog.md) · [Yol haritası](roadmap.md)

## Dahil

1. Tek çalışma alanı, tek kullanıcı rolü (owner); kullanıcı başına birden fazla sürümlü teklif kaydı, araştırmada tek teklif.
2. Teklif adı, çözdüğü iş, desteklenen sektör/entegrasyon, hariç durumlar, isteğe bağlı fiyat aralığı. Kullanıcı doğrulamadan AI önerisini kaydetme.
3. Sektör + bölge + hedef sonuç sayısı + minimum uygunluk. Başlamadan kota ve en yüksek tüketim gösterimi.
4. Kaynak onaylı sınırlı keşif; alternatif manuel domain/CSV. Sentetik modda bu yollar açıkça simülasyondur.
5. Bounded HTTP tarama, kanıt çıkarma, kaynak doğrulama, sürümlü kural puanı, ayrı kanıt kapsamı.
6. Sonuçlarda uygunluk, gerekçe, kaynak, kontrol zamanı, bilinmeyenler ve düzeltme/eleme.
7. Seçili firmalara kanıta bağlı mail taslakları; düzenle, kopyala, izinli alanları dışa aktar. Gönderim/kişisel email adresi gerekmez.
8. Sunucu tarafında deneme/kota, harcama rezervasyonu, iptal, kısmi sonuç, geri bildirim ve silme.

## Dahil değil

Genel şirket veri tabanı, otomatik mail gönderme, kişisel iletişim zenginleştirme, sınırsız tarama, sosyal platform kazıma, ilk sürümde CRM/ekip rolleri, abonelik tahsilatı, tüm otomasyonlara destek. Pazar karşılaştırması M5'tedir.

## Kabul koşulları

- AC1: Teklifin eski sürümüyle açılmış araştırmanın anlamı teklif düzenlenince değişmez.
- AC2: Keşif aday kaynağını saklayabildiği lisans kapsamında gösterir; mükerrer domainleri birleştirir, firma/domain eşleşmesini belirsiz bırakabilir.
- AC3: Her puan katkısı geçerli gözleme bağlıdır; bilinmeyen veya “bulunamadı” eksiklik puanı kazandırmaz.
- AC4: Eşik üstünde istenenden az firma varsa bulunan sayı ve durma nedeni gösterilir. Eksik sonuç için otomatik yeni ücretli iş açılmaz.
- AC5: Puan ve kapsam ayrı; satın alma yüzdesi, tahmini gelir veya iç operasyon iddiası üretilmez.
- AC6: Her taslak iddiası kullanıcı teklifine veya seçili gözleme bağlıdır; kaynak metni doğrulanamıyorsa iddia çıkarılır/taslak incelemeye düşer. Alıcı adresi toplama yok.
- AC7: İstek tekrarı iş/kota tüketimini çoğaltmaz. Başarısız analiz kullanıcı kotasından düşmez; sağlayıcı gideri muhasebeleştirilir.
- AC8: İptal/silme sonrası çalışan iş yeni sonuç yazamaz. Tenantlar arasında API, DB, görev, export ve taslak erişimi reddedilir.
- AC9: Masaüstü ve 390px görünümde temel iş tamamlanır; klavye, odak, ekran okuyucu etiketleri kontrol edilir.
- AC10: Sentetik demo gerçek firma/AI başarısı gibi görünmez; şablon taslak etiketlidir. İlk kurulum/indirmeden sonra dış internet/API anahtarı olmadan yeniden başlatılıp tüm akış sunulabilir. Yalnız gerekli yerel ağ bağlantıları; dış ağ ve ödeme kapalı. Aynı domain/API/SQL korunur; [profil kabul koşulları](../architecture/execution-profiles.md) doğrulanır.

## Deney

[Değerlendirme protokolü](../academic/evaluation-protocol.md) teknik kaliteyi; [müşteri doğrulaması](validation-plan.md) tekrar kullanımı ölçer. Sonuçlar henüz yok.

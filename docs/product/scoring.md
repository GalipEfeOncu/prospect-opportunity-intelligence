# Uygunluk puanı sözleşmesi

Amaç: satıcının hangi firmayı önce inceleyeceğini açıklamak. **Olasılık/talep/bütçe tahmini değil.** İlk rubric `appointment-intake-v1`, deneysel ağırlıklar; geçerlilik M2/M3te ölçülür.

## Girdi ve olgu

Teklif sürümü, firma kimlik eşleşmesi, kaynak izni, gözlem zamanı, destekleyen metin/ölçüm, extractor sürümü. Gözlem durumları: `observed`, `not_detected`, `not_checked`, `inaccessible`, `contradictory`. `not_detected` yalnız kontrol edilen sayfaların sınırını anlatır; yokluğu doğrulamaz.

## İlk kurallar (ikili, toplam 100)

- 25: İşletmenin randevulu hizmet sunduğu açıkça belirtiliyor.
- 25: Randevu talebi için telefon/mesajla manuel iletişim açıkça tarif ediliyor. İlk madde yalnız hizmet tipini, bu madde talep yöntemini ölçer.
- 25: Kullanıcıya açık talep yolunda tekrarlanabilir bir sorun gözleniyor: örneğin rezervasyon CTA bağlantısı 404. Form göndererek veya rezervasyon oluşturarak test etme. Sadece “widget bulamadım” puan vermez.
- 15: Teklifte gerekli görülen dışa açık kanalın varlığı doğrulanıyor (ör. WhatsApp bağlantısı). Bu entegrasyon yetkisi/CRM API erişimi demek değildir.
- 10: Teklifin açık sektör/bölge koşulları doğrulanıyor. Fiyat/bütçe uyumu dışarıdan varsayılmaz.

Aynı sinyalin tekrarları bir kere sayılır. Aynı kanıt farklı boyutu ancak ayrı önermeyi gerçekten destekliyorsa karşılayabilir. Çelişkili, eski, doğrulanamayan sinyal 0 katkı; UI nedeni gösterir. Toplam `sum(eligible contributions)`; eksik veriye göre yeniden ölçekleme yok. Açık hard-exclusion varsa sonuç `excluded`; desteklenmeyen teklif `unsupported`.

## Karşı kanıt ve uygun liste kapısı

Firma/domain eşleşmesi belirsizse yüksek uygunluk listesine girmez. Teklifin aynı işini zaten karşılayan çevrim içi talep/rezervasyon yolu gözlenirse `equivalent_solution_detected` kaydı üret; o eksiklik iddiasını ve ona dayalı taslağı engelle. Böyle aday ilk ailenin yüksek uygunluk listesinden `already_served_or_unclear` nedeniyle çıkarılır; tamamlayıcı bir hizmet ancak ayrı teklif/rubric ile değerlendirilebilir. Çalıştığına dair veri yalnız herkese açık GET akışından; rezervasyon/test mesajı gönderme yok. Salt telefon ve WhatsApp linki görmek işletmenin randevu otomasyonu olmadığını göstermez.

## Kapsam ve sıralama

`coverage = değerlendirilebilir ağırlık / 100` ayrı gösterilir; güven yüzdesi olarak adlandırılmaz. Çıkarma güveni categorical high/medium/low + yöntemin gerekçesidir; modelin kendi beyanı ölçülmüş olasılık değildir.
Sıra: uygun, güncel, eşik üstü sonuçlarda puan azalan; eşitte kapsam azalan, domain alfabetik. Eşik varsayılanı 70, kullanıcı ayarlayabilir. Her ölçüm aynı rubric/service version içinde anlamlıdır; farklı hizmet puanlarını doğrudan karşılaştırma.

Bir sinyal için yetersiz kanıt varsa kullanıcı daha fazla araştırmaya yönlendirilir. “Başarısız fetch” kötü site demek değildir. 30 günlük freshness başlangıç politikasıdır; eski sonuç görünür ama güncel eşik listesinde sayılmaz.

## Draft bağlantısı

Puanın kendisi mail iddiası değildir. Draft yalnız geçerli observation IDleri ve kullanıcının onaylı offer factleriyle üretilir. Genel fayda koşullu yazılır; ölçülmemiş gelir/iş kaybı yüzdesi yok. Silinen/eski kanıtı referanslayan taslak inceleme gerektirir.

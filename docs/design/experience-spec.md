# Ekran ve etkileşim şartnamesi

Durum: M1 için plan. Mode: **Operate** — kullanıcı araştırma ve seçim işini tamamlar. [Tasarım tokenları](../../DESIGN.md).

## Gezinme

Sol menü: **Araştırmalar, Teklifler, Taslaklar**. M5te **Pazar Araştırması** yeteneği hazırsa eklenir; boş “yakında” menüleri ilk sürümü doldurmaz. Sol altta yardım; sağ üst hesap menüsünden **Ayarlar** ve çıkış.
Ayarların kendi sol alt menüsü: Profil, Görünüm ve Dil, Çalışma Alanı, Kullanım ve Plan, Veri ve Gizlilik. “Tema” ve “Dil” ana ürün menüsüne dağılmaz. Kullanıcı panelinde provider/model/prompt seçici veya geliştirici ölçümü yok.

## Araştırmalar

İlk kullanımda rastgele KPI kartları yerine “İlk araştırmanı oluştur” ve sentetik örneği inceleme. Teklif yoksa önce kısa teklif formu. Kullanıcı serbest metin girebilir; AI şablon önerisini açık alanlara dönüştürür, son onay kullanıcıda.
Yeni araştırma: Teklif → Pazar ve sınırlar → Özet ve başlat (3 adım). Sektör/bölge, hedef sayı, min uygunluk; tüketim üst sınırı ve keşif kısıtı eylemden önce. Teknik token/crawl parametreleri gösterilmez.

## Sonuç çalışma alanı

Desktop varsayımı: 224px sol menü, esnek liste, seçildiğinde 360–440px kanıt paneli; 1100px altında panel ayrı görünüm/drawer, dar görünümde tam sayfa. Kesin kırılma noktası içerik testiyle ayarlanır.
Üstte araştırma adı, teklif, “İncelenen / uygun / bilgi yetersiz” sayıları, filtre ve seçili sayısı. Ana liste: firma, sektör/bölge, uygunluk, kısa gerekçe, kanıt kapsamı, son kontrol, seçim. Satıra tıklama kanıt açar; checkbox yalnız seçim yapar. Ekran okuyucu adları farklı.
Kanıt paneli: firma → neden uygun → puan katkıları → gözlemler/kaynaklar → bilinmeyenler → düzelt/ele. Teklif ile kanıt yan yana anlaşılır. Puan gerekçesi seçilince ilgili kanıt açılır; klavyeyle de ulaşılır. URL yeni sekmede güvenli açılır, kaynak HTML uygulamada render edilmez.
Seçim olduğunda bağlamsal araç çubuğu: “3 firma için taslak oluştur”. Buton kota ön izlemesini verir. Tüm sayfalardaki sonuçları sessizce seçme; sayfa/toplam seçim ayrı.

## Taslak inceleme

Firma listesi → düzenlenebilir konu/gövde → bağlı kanıt. Her taslak durum etiketi: hazırlanıyor, hazır, inceleme gerekli, başarısız. Düzenlemede kaydet/geri al; kaydedilmemiş içerik kaybolmaz. Toplu işte tek firmanın hatası diğerini silmez. Kopyala/export sonrası somut onay; otomatik gönderim yok. Eski/silinmiş kanıt görünür uyarı ve yeniden inceleme ister.

## Zorunlu durumlar

- Kaynak izni/plan yok: neden + kullanılabilir manuel domain yolu; görünmez hata veya sahte sonuç yok.
- Kota dolu: kalan/reset tarihi; görev başlamaz. Otomatik satın alma yok.
- İş sürüyor: keşif/analiz adımı ve gerçek sayılar; uydurma % ilerleme yok.
- Yetersiz sonuç: bulunan sayı ve neden; kullanıcı izin verirse yeni araştırma.
- Bot engeli/robots/timeout: bilgi yetersiz; “firma eksik” denmez.
- Kısmi başarı/iptal: hazır sonuçlar ve hangi adımların durduğu.
- Oturum bitti: tekrar giriş sonrası kaydedilmiş çalışma korunur.
- Desteklenmeyen teklif: anlaşılır açıklama ve desteklenen aile; genel skor uydurma yok.
- Demo: üstte sabit “Sentetik örnek” işareti; gerçek müşteri logosu veya başarı sayısı yok.

## UI doğrulama kapısı

Masaüstü ve 390px: teklif→sonuç→kanıt→taslak. Klavyeyle tamamlanma, görünür focus, 200% zoom/reflow, erişilebilir dialog/menü, etiketli form ve inline hata. Renk tek anlam taşıyıcısı değil. Pointer hedefi tasarımda en az 44px hedeflenir. Sayfa yatay taşmaz; uzun kanıt kontrollü açılır. Skeleton ölçülü, arayüz zıplamaz.

Görsel QA raporu ancak çalışan ekran görüntülerinden yazılır; mevcut durum yalnız plan.

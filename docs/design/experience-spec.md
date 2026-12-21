# Ekran ve etkileşim şartnamesi

B4 çalışma alanı, teklif ve araştırma formlarını sağlar. B5 sonuç listesini ve bağlı kanıt panelini uygular. B6.1 aday panelinden tek taslak üretir ve önizler. Düzenleme, kopyalama ve dışa aktarma B6.2, silme B6.3 kapsamındadır. [Tasarım tokenları](../../DESIGN.md) · [ADR 0028](../architecture/adr/0028-local-fixture-research-worker.md)

## Gezinme

İş menüsü B4'te **Araştırmalar** ve **Teklifler** içerir. Taslaklar B6'da, Pazar Araştırması M5'te akışları hazır olduğunda eklenir. Sağ üst **Hesap** menüsünde **Ayarlar** ve çıkış yer alır.

Ayarlar görünüm, dil ve çalışma alanı bilgisini ayrı sayfada gösterir. Açık, koyu veya sistem teması seçilebilir. Arayüz dili Türkçedir. Profil, kullanım ve veri tercihleri ilgili akışlar hazır olduğunda eklenir.

## Araştırmalar

Araştırma listesi kayıt durumunu ve kalan analiz hakkını gösterir. Teklif yoksa form kayıtlı teklif ister. B4 teklif metni kullanıcı tarafından yazılır ve düzenleme yeni sürüm yaratır.
Yeni araştırma: Teklif → Pazar ve sınırlar → Özet ve başlat (3 adım). Sektör/bölge, hedef sayı, min uygunluk; tüketim üst sınırı ve keşif kısıtı eylemden önce. Teknik token/crawl parametreleri gösterilmez.

Kabulden sonra araştırma ayrıntısı açılır. Seçilen teklif sürümü ve analiz tavanı **Araştırma koşulları** altında gösterilir. İş sürüyorsa gerçek kayıt durumuna göre bilgi ve iptal eylemi görünür.

## Sonuç çalışma alanı

B5, masaüstünde aday listesi ve kanıtı yan yana gösterir. Dar ekranda aday seçilince kanıt görünümü açılır ve kullanıcı adaylara dönebilir. Uygunluk puanı ve kanıt kapsamı ayrı alanlardadır. Kural bağlantısı metin olarak saklanan sentetik kaynak gözlemine gider. Çoklu seçim ve taslağa geçiş B6 kapsamında kalır.

Desktop varsayımı: 224px sol menü, esnek liste, seçildiğinde 360–440px kanıt paneli; 1100px altında panel ayrı görünüm/drawer, dar görünümde tam sayfa. Kesin kırılma noktası içerik testiyle ayarlanır.
Üstte araştırma adı, teklif, “İncelenen / uygun / bilgi yetersiz” sayıları, filtre ve seçili sayısı. Ana liste: firma, sektör/bölge, uygunluk, kısa gerekçe, kanıt kapsamı, son kontrol, seçim. Satıra tıklama kanıt açar; checkbox yalnız seçim yapar. Ekran okuyucu adları farklı.
Kanıt paneli: firma → neden uygun → puan katkıları → gözlemler/kaynaklar → bilinmeyenler → düzelt/ele. Teklif ile kanıt yan yana anlaşılır. Puan gerekçesi seçilince ilgili kanıt açılır; klavyeyle de ulaşılır. URL yeni sekmede güvenli açılır, kaynak HTML uygulamada render edilmez.
Seçim olduğunda bağlamsal araç çubuğu: “3 firma için taslak oluştur”. Buton kota ön izlemesini verir. Tüm sayfalardaki sonuçları sessizce seçme; sayfa/toplam seçim ayrı.

## Taslak inceleme

Firma listesi → düzenlenebilir konu/gövde → bağlı kanıt. Her taslak durum etiketi: hazırlanıyor, hazır, inceleme gerekli, başarısız. Düzenlemede kaydet/geri al; kaydedilmemiş içerik kaybolmaz. Toplu işte tek firmanın hatası diğerini silmez. Kopyala/export sonrası somut onay; otomatik gönderim yok. Eski/silinmiş kanıt görünür uyarı ve yeniden inceleme ister.

**B6.1 önizleme.** Aday kanıt panelinde **Taslak** bölümü, kullanılabilir gözlem varsa **Taslak hazırla**, varsa **Taslağı aç** gösterir. Kullanılabilir gözlem yoksa neden bir uyarıyla açıklanır ve taslak oluşmaz. Önizleme sayfası konu ve gövdeyi, “Sentetik örnek · Yerel şablon · Hiçbir yere gönderilmez” satırını ve **Dayanaklar** listesini gösterir. Her cümle kaynak adresi, kontrol zamanı ve **Kanıtı göster** bağlantısıyla (bağlı gözleme) ya da sabit teklif sürümüyle gösterilir. Durum etiketi **Hazır** veya **İnceleme gerekli**dir. Dayanağın süresi taslak oluştuktan sonra dolarsa taslak açıldığında **İnceleme gerekli** olur, sayfa başında açıklama çıkar ve ilgili cümle **Kanıtın süresi geçti** ya da **Kanıt kullanılamıyor** diye işaretlenir. Metin değişmez ve gizlenmez. Güncel taslak için araştırma yeniden çalıştırılır. [ADR 0031](../architecture/adr/0031-evidence-grounded-template-drafts.md)

**B6.2 düzenleme ve çıktı.** **Taslağı düzenle** konu ve kapanış seçeneklerini ve kanıt cümlelerinin sırasını açar. Eski dayanak seçim listesinde işaretlenir. Kaydetme çakışırsa seçimler korunur ve yeni sürüm ayrı sekmede açılabilir. **Taslağı kopyala** kaydedilmiş hazır metni panoya yazar. Araştırma altındaki **Araştırmanın taslakları** bölümü seçili taslakları CSV olarak indirir. Sunucu, kopyalama ve indirme sırasında güncelliği yeniden denetler. [ADR 0032](../architecture/adr/0032-versioned-draft-edit-and-export.md)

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

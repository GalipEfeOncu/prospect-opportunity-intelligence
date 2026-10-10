# Mimari dersi ve bitirme projesi için kapsam

2026-10-07. Kullanıcı Fırat Üniversitesi Yazılım Mühendisliğinde okuyor; aynı projeyi devam ettirmeyi sorun olarak görmüyor ve proje kalitesini soruyor. Bu belge bir kurum yönetmeliği incelemesi veya hocadan alınmış onay değildir; kalite ve teslim kapsamı önerisidir. Uygulama/deney sonucu henüz yok.

## Yazılım tasarımı ve mimarisi dersi

Bu aşamada ürünün bitmesi gerekmez. Proje, gerçek gereksinimlerden teknik karar üretmeyi göstermek için uygun kapsam sunuyor: sağlayıcı değişimi, dış veri belirsizliği, kullanıcı izolasyonu, uzun iş/iptal, maliyet sınırı ve ücretsiz sunum ihtiyacı.

Önerilen küçük teslim paketi:

1. Problem/aktörler ve tek ana kullanım senaryosu: ajans, hizmet, araştırma, kanıt, taslak. Dahil olmayanları açıkla.
2. Fonksiyonel gereksinimler ve ölçülebilir kalite senaryoları. Örneğin internet kesikken hazırlanmış demo çalışır; ikinci tenant birincinin raporunu okuyamaz; aynı araştırma isteği ikinci kez kota tüketmez.
3. C4 bağlam/container ve bir component görünümü; C4 sistemi dış çevreden iç parçalara doğru anlatan diyagram yaklaşımıdır. Gerekiyorsa ders şablonuna uygun UML use-case/sequence; ER ilişkileri. Bunlar bugün yeni çizilmedi.
4. Az sayıda iyi savunulan ADR: modüler monolit; PostgreSQL/RLS; arka plan işi; kural tabanlı puan; demo/live adaptörü. Her birinde en az bir gerçek alternatif ve seçimin bedeli. Çok dosya sayısı kalite kanıtı değildir.
5. Tek araştırmanın sequence akışı ve hata senaryosu: kaynak erişilemez, iş iptal edilir veya aynı istek yinelenir.
6. Tasarım değişikliği örneği: ADR0006 → ADR0020 ve ADR0007 → ADR0021. Eski kararın neden değiştiğini, hangi dosyaların etkilendiğini göster.

Ders teslimi gerektiriyorsa küçük bir mimari prototip yeterli olabilir; hangi kanıtı çalıştırdığımız hangisini tasarladığımız ayrı belirtilir. Tam SaaS, ödeme veya gerçek müşteri dersi anlatmak için önkoşul değildir. Başlangıç sürümü/teslim kapsamı kaydedilerek sonraki gelişim görünür tutulur; henüz teslim etiketi/tag oluşturulmadı.

## Dördüncü sınıf bitirme projesi

Aynı temel, çalışan ve ölçülmüş mühendislik projesine büyütülebilir. Yalnız APIye metin gönderip ekran göstermek sınırlı katkıdır. Bu projenin savunulabilir katkısı: kaynağına bağlı olgu modeli, açıklanabilir hizmet puanlaması, bilinmeyen/çelişki davranışı, tenant güvenliği, arka plan işlerinin güvenilirliği ve bu tercihlerin ölçümü.

Önerilen bitirme sorusu: “Kaynak kanıtına dayalı, hizmete özel sıralama; yalnız sektör ve bölge filtresine göre daha yararlı firma adayları üretiyor mu?” Bu bir araştırma sorusudur, olumlu sonucu garanti değildir.

Teslim çekirdeği:

- Tek hizmet ailesinde gerçek çalışan uçtan uca akış ve tekrarlanabilir ücretsiz yerel demo.
- Aynı veri üzerinde basit sektör/bölge yöntemi ile kanıtlı kural puanlaması; uygun kaynak/harcama sağlanırsa ek AI yöntemi. Gemini yok; çok model karşılaştırması zorunlu değil.
- İnsan etiketleriyle uygunluk/kanıt doğruluğu, eksik kanıtta çekimserlik, gecikme, toplam gider ve hata davranışı; ölçüm kapsamı ve örneklem sınırı.
- Tenant/iptal/silme/kota testleri, açıklanmış mimari, sürüm geçmişi, kurulum ve kullanım raporu. UI kullanılabilirliği gerçek görevlerle değerlendirilmeli.
- AI katkı beyanı; öğrenci temel akışı, karar alternatiflerini ve bir hatanın nasıl giderileceğini açıklayabilmeli.

Ücretsiz sentetik demo mimari davranışı kanıtlayabilir; gerçek pazar kapsaması, canlı AI kalitesi veya satış başarısını kanıtlamaz. Gerçek veri yoksa bunu raporun iddia sınırına yaz ve deney sorusunu mühendislik davranışıyla sınırla. Bitirme için gerçek veri değerlendirmesi mümkün olduğunda katkı daha güçlü olur. Ticari tahsilat ve 10–20 müşteri akademik başarının önkoşulu değildir.

## Kaliteyi düşürecek ve yükseltecek seçimler

Tüm sektörleri/otomasyonları, genel firma deposunu ve CRM/otomatik gönderimi aynı anda yapmak kapsamı dağıtır. Tek aileyi iyi yapmak; alternatifleri karşılaştırmak; başarısız örnekleri ve sınırlılıkları göstermek daha savunulabilir. Mikroservis veya daha pahalı sağlayıcı eklemek kendi başına mimari kalite değildir.

[Deney protokolü](evaluation-protocol.md), [rapor iskeleti](report-outline.md), [profil tasarımı](../architecture/execution-profiles.md) ve [yol haritası](../product/roadmap.md) bunun uygulama yönüdür. Mimari dersi için tasarım dosyası; bitirme için aynı tasarımın çalışan/ölçülmüş ilerlemesi hedeflenir.

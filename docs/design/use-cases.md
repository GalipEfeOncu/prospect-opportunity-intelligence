# Use Case ve UC-01 araştırma senaryosu

B4, UC-01'in teklif seçme, kriter girme ve araştırma kaydını açma adımlarını çalıştırır. İş yürütme ve sonuç inceleme sonraki aşamalardadır. [Ürün kapsamı](../product/mvp.md) · [İş akışları](../product/workflows.md)

![Ajans kullanıcısını beş Prospect kullanım hedefine bağlayan UML Use Case diyagramı](diagrams/use-cases.svg)

[Düzenlenebilir UML kaynağı](diagrams/use-cases.puml)

Ajans kullanıcısı Prospect'in dışındaki aktördür. Yerel demo arama verisini uygulama içinden alır. Diyagram M1'deki kullanıcı hedeflerini gösterir. Sonuç inceleme ve taslak hazırlama, başlangıç isteğinden sonra kullanıcının seçtiği ayrı işlerdir.

## UC-01 — Firma araştırması başlat

| Alan | Tanım |
| --- | --- |
| Aktör ve amaç | Ajans kullanıcısı seçtiği hizmete uygun adayları kanıtıyla inceleyebileceği bir araştırma başlatır. |
| Tetikleyici | Kullanıcı koşulları gözden geçirip araştırmayı başlatır. |
| Ön koşullar | Kullanıcı oturum açmıştır ve çalışma alanında yetkilidir. Desteklenen aileye ait onaylı bir teklif sürümü vardır. |
| Girdi | Teklif sürümü, sektör/bölge veya kullanıcı domain listesi, hedef sonuç sayısı, minimum uygunluk ve istek anahtarı. M1 girdi ve kaynak davranışı sentetiktir. |
| Başarılı son koşul | Araştırma ve bağlı teklif/puanlama sürümleri kayıtlıdır. Kota ayrılmıştır ve arka plan işi başlatılabilir. Kullanıcı araştırma kimliğiyle durumu izleyebilir. |
| Reddedilen yeni isteğin son koşulu | Yeni araştırma, yeni kota rezervasyonu ve iş kaydı oluşmaz. |

### Temel akış

1. Kullanıcı bir teklif seçer ve araştırma kriterlerini girer. Ekran araştırma sınırlarını ve beklenen en yüksek tüketimi gösterir.
2. Kullanıcı başlatır. Sunucu oturumdan çalışma alanını belirler, girdiyi ve teklif sürümüne erişimi doğrular.
3. Sunucu istek anahtarını denetler. Yeni ve geçerli istek için kota rezervasyonu, araştırma kaydı ve iş başlatma kaydı tek veri tabanı işlemiyle oluşur.
4. Sunucu araştırma kimliğini ve `queued` durumunu döndürür. Kullanıcı araştırma durumuna geçebilir.
5. Arka plan işi kayıtlı sürümlerle örnek adayları inceler. Sonuçlar geldikçe kullanıcı kaynakları, gözlemleri, puan gerekçesini ve varsa kısmi sonucu görebilir.

### Alternatif ve hata akışları

| Koşul | Beklenen davranış |
| --- | --- |
| Kullanıcı oturum açmamış ya da teklif bu çalışma alanına ait değil. | `401` veya `404`. Yetki sunucudaki üyelikten doğrulanır. |
| Kriterler geçersiz ya da teklif desteklenmiyor. | `422`. Düzeltilebilen alan veya desteklenen teklif açıklanır. |
| Aynı anahtar ve aynı içerik yineleniyor. | Mevcut araştırma döner. Ek iş ve rezervasyon oluşmaz. |
| Aynı anahtar, farklı içerikle geliyor. | `409`. Kullanıcı yeni araştırmayı ayrı istekle başlatabilir. |
| Kota yetersiz. | `429` ve yenilenme zamanı. Yeni iş oluşmaz. |
| Örnek kaynak erişilemiyor ya da aday sayısı yetersiz. | Kullanılabilir sonuç ve durma nedeni gösterilir. Bilgi yetersizliği eksiklik puanı kazandırmaz. |
| Araştırma iptal ediliyor veya siliniyor. | Yeni maliyetli adım durdurulur. Silme sonrasında eski işten gelen sonuç kaydedilmez. |

[Sequence görünümü](research-sequence.md) · [Class görünümü](class-diagram.md) · [API sözleşmesi](../api/contract.md) · [Doğrulama planı](../testing/research-traceability.md)

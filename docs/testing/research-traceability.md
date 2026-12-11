# UC-01 gereksinim ve doğrulama tablosu

Kapsam, [firma araştırması başlatma senaryosu](../design/use-cases.md) ve ilgili M1 koşullarıdır. Beklenen sonuçlar [MVP kabul koşullarından](../product/mvp.md) gelir. B2–B4 kanıtı ilgili satırlardadır. İş yürütücüsü ve sonuç paneli B5 kapsamındadır.

| Kabul koşulu | Tasarım ve karar | Beklenen kontrol |
| --- | --- | --- |
| AC1 · Teklif sürümünü sabitle | [Class görünümü](../design/class-diagram.md), [teklif API'si](../api/contract.md) | [B2 testi](../../packages/domain/tests/scoring.test.ts) anlık görüntüyü doğrular. [B4 tarayıcı testi](../../apps/web/tests/demo.spec.ts) teklif düzenlendikten sonra orijinal araştırmanın eski ad ve sürümü gösterdiğini doğrular. |
| AC3 ve AC5 · Kanıta bağlı puan ve ayrı kapsam | [ADR 0025](../architecture/adr/0025-domain-scoring-inputs.md), [puan kuralları](../product/scoring.md) | [B2 testleri](../../packages/domain/tests/scoring.test.ts) pozitif katkıyı gözlem kimliğine bağlar, bilinmeyen/eski/çelişkili kaydı sıfır katkıyla tutar ve eşdeğer çözümü eler. Sonuç panelinde bu ilişkinin gösterimi B5'te sınanacak. |
| AC4 · Kısmi ve yetersiz sonuç | [Durum akışı](../product/workflows.md), [UC-01](../design/use-cases.md) | Hedefin altında geçerli aday içeren örnekte bulunan sayı ve durma nedeni gösterilir. Yeni araştırma kendi kendine başlamaz. |
| AC7 · İş ve kota tekrarı oluşmaz | [Sequence görünümü](../design/research-sequence.md), [ADR 0026](../architecture/adr/0026-atomic-research-admission.md) | [B3 testi](../../scripts/test-database.mjs) eşzamanlı aynı isteği ve ardışık tekrarı tek araştırma, iş ve rezervasyonla doğrular. Farklı içerik çakışır, kota yarışı sınırı aşamaz ve yazma hatası tüm kaydı geri alır. Çalışan işin tüketimi ayrıca sınanacak. |
| AC8 · Çalışma alanı sınırı ve silme | [ADR 0009](../architecture/adr/0009-multi-tenancy.md), [ADR 0018](../architecture/adr/0018-retention.md) | [B3 testi](../../scripts/test-database.mjs) iki Auth hesabıyla çapraz okuma ve başlatma girişimini reddeder, iş bağlantısında çalışma alanını doğrular. İş, taslak, dışa aktarma, iptal ve silme yolları kendi aşamalarında test edilecek. |
| AC9 · Ana görev erişilebilir | [Ekran şartnamesi](../design/experience-spec.md) | [B4 tarayıcı testi](../../apps/web/tests/demo.spec.ts) masaüstü ve 390 pikselde formu, klavye ile odak geçişini, doğrulama mesajını ve hata sonrası yeniden denemeyi sınar. Kanıt ve kısmi sonuç B5'te sınanacak. |
| AC10 · Yerel çevrimdışı demo | [ADR 0021](../architecture/adr/0021-zero-provider-cost-demo.md), [çalışma profili](../architecture/execution-profiles.md) | İlk kurulumdan sonra dış interneti kapat, servisleri yeniden başlat, tekliften taslak ve silmeye kadar akışı tamamla. Harici çağrı oluşmadığını kaydet. |

AC2 keşif kaynağı haklarını ve doğrulamasını kapsar. AC6 taslak iddialarını kapsar. Bu iki koşul [MVP kapsamı](../product/mvp.md) ve [M1 iş sırasındaki](../product/implementation-backlog.md) kendi görevlerinde takip edilir.

Test çalıştırıldığında [doğrulama stratejisindeki](strategy.md) sonuç kaydı kurallarını kullan. Böylece tabloda beklenen davranış ve ilgili çalışma kanıtına aynı yerden ulaşılabilir.

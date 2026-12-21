# UC-01 gereksinim ve doğrulama tablosu

Kapsam, [firma araştırması başlatma senaryosu](../design/use-cases.md) ve ilgili M1 koşullarıdır. Beklenen sonuçlar [MVP kabul koşullarından](../product/mvp.md) gelir. B2–B6.1 kanıtı ilgili satırlardadır.

| Kabul koşulu | Tasarım ve karar | Beklenen kontrol |
| --- | --- | --- |
| AC1 · Teklif sürümünü sabitle | [Class görünümü](../design/class-diagram.md), [teklif API'si](../api/contract.md) | [B2 testi](../../packages/domain/tests/scoring.test.ts) anlık görüntüyü doğrular. [B4 tarayıcı testi](../../apps/web/tests/demo.spec.ts) teklif düzenlendikten sonra orijinal araştırmanın eski ad ve sürümü gösterdiğini doğrular. |
| AC3 ve AC5 · Kanıta bağlı puan ve ayrı kapsam | [ADR 0025](../architecture/adr/0025-domain-scoring-inputs.md), [puan kuralları](../product/scoring.md) | [B2 testleri](../../packages/domain/tests/scoring.test.ts) katkıyı gözlem kimliğine bağlar. [B5 tarayıcı testi](../../apps/web/tests/demo.spec.ts) ayrı puan ve kapsamı, katkıdan örnek kaynak gözlemine geçişi ve erişilemeyen kaynak durumunu doğrular. |
| AC4 · Kısmi ve yetersiz sonuç | [Durum akışı](../product/workflows.md), [UC-01](../design/use-cases.md) | [B5 tarayıcı testi](../../apps/web/tests/demo.spec.ts) hedefe ulaşamayan araştırmayı, boş bölgeyi ve kota aşımı yanıtını doğrular. |
| AC6 · Taslak cümlesini dayanağa bağla | [ADR 0031](../architecture/adr/0031-evidence-grounded-template-drafts.md), [ADR 0032](../architecture/adr/0032-versioned-draft-edit-and-export.md) | [Veri tabanı testi](../../scripts/test-database.mjs) metnin dayanaklarla uyumunu ve sürüm yarışında tek yazmayı doğrular. [Tarayıcı testi](../../apps/web/tests/demo.spec.ts) düzenlemeyi, kopyalamayı, CSV'yi ve süresi dolan dayanakla çıktı reddini doğrular. |
| AC7 · İş ve kota tekrarı oluşmaz | [Sequence görünümü](../design/research-sequence.md), [ADR 0026](../architecture/adr/0026-atomic-research-admission.md) | [B3 testi](../../scripts/test-database.mjs) eşzamanlı aynı isteği ve ardışık tekrarı tek araştırma, iş ve rezervasyonla doğrular. Farklı içerik çakışır, kota yarışı sınırı aşamaz ve yazma hatası tüm kaydı geri alır. Çalışan işin tüketimi ayrıca sınanacak. |
| AC8 · Çalışma alanı sınırı ve silme | [ADR 0009](../architecture/adr/0009-multi-tenancy.md), [ADR 0018](../architecture/adr/0018-retention.md) | [B3 testi](../../scripts/test-database.mjs) iki Auth hesabıyla çapraz okuma ve başlatma girişimini reddeder, iş bağlantısında çalışma alanını doğrular. İş, taslak, dışa aktarma, iptal ve silme yolları kendi aşamalarında test edilecek. |
| AC9 · Ana görev erişilebilir | [Ekran şartnamesi](../design/experience-spec.md) | [B4 tarayıcı testi](../../apps/web/tests/demo.spec.ts) masaüstü ve 390 pikselde formu, klavye ile odak geçişini, doğrulama mesajını ve hata sonrası yeniden denemeyi sınar. Kanıt ve kısmi sonuç B5'te sınanacak. |
| AC10 · Yerel çevrimdışı demo | [ADR 0021](../architecture/adr/0021-zero-provider-cost-demo.md), [çalışma profili](../architecture/execution-profiles.md) | İlk kurulumdan sonra dış interneti kapat, servisleri yeniden başlat, tekliften taslak ve silmeye kadar akışı tamamla. Harici çağrı oluşmadığını kaydet. |

AC2 keşif kaynağı haklarını ve doğrulamasını kapsar. Bu koşul [MVP kapsamı](../product/mvp.md) ve [M1 iş sırasındaki](../product/implementation-backlog.md) kendi görevinde takip edilir.

Test çalıştırıldığında [doğrulama stratejisindeki](strategy.md) sonuç kaydı kurallarını kullan. Böylece tabloda beklenen davranış ve ilgili çalışma kanıtına aynı yerden ulaşılabilir.

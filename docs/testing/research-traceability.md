# UC-01 gereksinim ve doğrulama tablosu

Kapsam, [firma araştırması başlatma senaryosu](../design/use-cases.md) ve ilgili M1 koşullarıdır. Beklenen sonuçlar [MVP kabul koşullarından](../product/mvp.md) gelir. B2'nin domain kanıtı ilgili satırlardadır. UC-01'in uçtan uca akışı sonraki aşamalara bağlıdır.

| Kabul koşulu | Tasarım ve karar | Beklenen kontrol |
| --- | --- | --- |
| AC1 · Teklif sürümünü sabitle | [Class görünümü](../design/class-diagram.md), [teklif API'si](../api/contract.md) | [B2 testi](../../packages/domain/tests/scoring.test.ts) eski teklif sürümünün girdi değişikliklerinden etkilenmediğini doğrular. Eski araştırmanın DB ve API üzerinden bu sürüme bağlı kalması ayrıca sınanacak. |
| AC3 ve AC5 · Kanıta bağlı puan ve ayrı kapsam | [ADR 0025](../architecture/adr/0025-domain-scoring-inputs.md), [puan kuralları](../product/scoring.md) | [B2 testleri](../../packages/domain/tests/scoring.test.ts) pozitif katkıyı gözlem kimliğine bağlar, bilinmeyen/eski/çelişkili kaydı sıfır katkıyla tutar ve eşdeğer çözümü eler. Sonuç panelinde bu ilişkinin gösterimi B5'te sınanacak. |
| AC4 · Kısmi ve yetersiz sonuç | [Durum akışı](../product/workflows.md), [UC-01](../design/use-cases.md) | Hedefin altında geçerli aday içeren örnekte bulunan sayı ve durma nedeni gösterilir. Yeni araştırma kendi kendine başlamaz. |
| AC7 · İş ve kota tekrarı oluşmaz | [Sequence görünümü](../design/research-sequence.md), [ADR 0004](../architecture/adr/0004-background-jobs.md) | Aynı anahtar ve içerikle art arda veya eşzamanlı iki istek tek araştırma kimliği ve tek rezervasyon üretir. Farklı içerik çakışır. Başarısız işin kullanıcı kotası ve gider kaydı ayrı denetlenir. |
| AC8 · Çalışma alanı sınırı ve silme | [ADR 0009](../architecture/adr/0009-multi-tenancy.md), [ADR 0018](../architecture/adr/0018-retention.md) | B çalışma alanından A'nın kaydına erişim reddedilir. İptal veya silme sırasında geciken iş aynı kayda yeni sonuç yazamaz. |
| AC9 · Ana görev erişilebilir | [Ekran şartnamesi](../design/experience-spec.md) | Araştırma başlatma ve kanıt inceleme, masaüstünde ve 390px'de klavyeyle tamamlanır. Hata ve kısmi sonuç görünür kalır. |
| AC10 · Yerel çevrimdışı demo | [ADR 0021](../architecture/adr/0021-zero-provider-cost-demo.md), [çalışma profili](../architecture/execution-profiles.md) | İlk kurulumdan sonra dış interneti kapat, servisleri yeniden başlat, tekliften taslak ve silmeye kadar akışı tamamla. Harici çağrı oluşmadığını kaydet. |

AC2 keşif kaynağı haklarını ve doğrulamasını kapsar. AC6 taslak iddialarını kapsar. Bu iki koşul [MVP kapsamı](../product/mvp.md) ve [M1 iş sırasındaki](../product/implementation-backlog.md) kendi görevlerinde takip edilir.

Test çalıştırıldığında [doğrulama stratejisindeki](strategy.md) sonuç kaydı kurallarını kullan. Böylece tabloda beklenen davranış ve ilgili çalışma kanıtına aynı yerden ulaşılabilir.

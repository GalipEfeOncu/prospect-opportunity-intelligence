# UC-01 sınıf tasarımı

Durum: M1 için mantıksal UML görünümü. Sınıf ve işlem adları tasarım düzeyindedir. Fiziksel tablo ve anahtarlar [veri modelinde](../database/data-model.md) tanımlanır.

![Araştırma servisi, arka plan işi, arama sözleşmesi ve aday, gözlem, puan sınıflarının UML ilişkileri](diagrams/research-class.svg)

[Düzenlenebilir UML kaynağı](diagrams/research-class.puml)

## Sorumluluklar ve ilişkiler

- `ResearchService` araştırma başlatma işini koordine eder. `ResearchWorker` kabul edilmiş işi yürütür ve keşif için `SearchProvider` arayüzüne bağımlıdır.
- Bir `AnalysisRun` tam olarak bir `OfferVersion` kullanır. Aynı teklif sürümü birden fazla araştırmaya bağlanabilir. Sürüm araştırma başladıktan sonra sabit kalır.
- Araştırma sıfır veya daha çok aday içerir. Adayın gözlemleri bu araştırmaya aittir. Aday puanlama tamamlanana kadar puan kaydı bulunmayabilir. Bu görünüm pozitif puan katkılarını ve onları destekleyen bir veya daha fazla gözlemi gösterir.
- `OfferVersion`, `Observation` ve `evaluateFit` saf domain paketinde yer alır. Yerel işleyici sentetik kaynağı doğrudan çağırır ve gözlemleri domain puanlayıcısına iletir. `SearchProvider` ve `FixtureSearchAdapter` UML'deki hedef arama sınırını gösterir. [Kod ve tasarım karşılıkları](patterns-and-solid.md)
- Dolu elmas, bu kullanım diliminde üst kayda bağlı yaşam döngüsünü gösterir. Sayfa çekimi, iş denemesi ve yetki kayıtları ayrı veri modeli ayrıntılarıdır. Kesikli ok bir bileşenin çağrı bağımlılığını gösterir.

## İki tasarım alternatifi

| Önceki olası tasarım | Önerilen sorumluluk dağılımı | Kazanç ve bedel |
| --- | --- | --- |
| `ResearchWorker → SearchSdk` | `ResearchWorker → SearchProvider ← FixtureSearchAdapter`. İzinli canlı kaynak için ayrı adaptör aynı beklenen aday biçimini döndürür. | Bağımlılığı tersine çevirme ve Adapter. Örnek veri ve dış sağlayıcı aynı iş akışına bağlanabilir. Her adaptör için alan eşleme ve hata davranışı denetlenir. |
| Ekran ve arka plan işi ayrı ayrı puan hesaplar. | İş kuralı domain içinde tek yerde hesaplanır. Ekran kayıtlı puanı ve gerekçesini okur. | Tek sorumluluk ve DRY. Farklı ekranların aynı kanıta farklı puan vermesi önlenir. Kural değişikliği sürümlenmelidir. |

[ADR 0002 · modüler monolit](../architecture/adr/0002-backend-framework.md) · [ADR 0013 · kanıt ve puan](../architecture/adr/0013-evidence-scoring-contract.md) · [ADR 0021 · yerel demo](../architecture/adr/0021-zero-provider-cost-demo.md) · [Sequence görünümü](research-sequence.md)

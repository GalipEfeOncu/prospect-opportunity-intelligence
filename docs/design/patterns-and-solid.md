# UC-01 — Tasarım kalıpları ve SOLID

Ajans kullanıcısı seçtiği teklif için firma araştırması başlatır. Uygulama isteği kabul eder, yerel işleyici sentetik adayları değerlendirir ve sonuçta her puan katkısı dayandığı gözleme bağlanır. Bu sayfa Yazılım Tasarımı ve Mimarisi dersinde bu akışın kararlarını savunmak için kullanılır. [Kullanım senaryosu](use-cases.md) · [Sınıf görünümü](class-diagram.md) · [Sıra diyagramı](research-sequence.md)

## Hangi problemi hangi kalıpla çözdük?

| Problem | Seçim ve gerekçe | Kod, durum ve bedel |
| --- | --- | --- |
| Ekran, arka plan işi ve iş kuralları farklı nedenlerle değişir. | **Modüler monolit**, bir ürün içinde modül sınırları kuran mimari yaklaşımdır. Web isteği ve iş yürütme uygulamada, puanlama bağımsız domain paketindedir. Bu ayrım puan kurallarını sunucu başlatmadan sınamayı sağlar. | Yerel demoda uygulanmış. Bağımlılık sınırlarını ekip korur. [Sistem tasarımı](../architecture/system-design.md) · [ADR 0002](../architecture/adr/0002-backend-framework.md) · [Puanlama](../../packages/domain/src/scoring.ts) |
| Araştırma kaydı oluşup kota ya da iş kaydı eksik kalabilir. | **Transactional Outbox**, iş kaydını ilgili verilerle aynı veri tabanı işlemi içinde yazar. Araştırma, kota rezervasyonu ve `job_outbox` satırı birlikte kaydedilir. Yerel işleyici bekleyen kaydı sonradan alır. | Yerel demoda uygulanmış. İşleyici bekleyen işi düzenli sorgular. Kesinti sonrası denemeler geçici sahiplik anahtarıyla yönetilir. [SQL](../../supabase/migrations/20261211000100_research_admission.sql) · [İşleyici](../../apps/web/scripts/research-worker.ts) · [ADR 0026](../architecture/adr/0026-atomic-research-admission.md) · [ADR 0028](../architecture/adr/0028-local-fixture-research-worker.md) |
| İstek sahibi, kota ve iş tablolarının yazma sırasını bilmek zorunda kalabilir. | **Facade (cephe)** istemciye birden fazla alt işlemi kapsayan tek giriş sunar. Araştırma API'si istemciye tek başlatma işlemi sunar, `start_analysis_run` SQL fonksiyonu ilgili yazmaları koordine eder. | Uygulamada Facade yaklaşımının işlevsel karşılığı API ve SQL sınırıdır. Mantıksal UML bu koordinasyonu `ResearchService` adıyla gösterir. Bu sınır tek başına bütünlüğü sağlamaz; bütünlük SQL işlemiyle sağlanır. [API](../../apps/web/src/app/api/v1/analysis-runs/route.ts) · [SQL](../../supabase/migrations/20261211000100_research_admission.sql) |
| Sentetik kayıt ve gelecekteki sağlayıcı farklı yanıt biçimleri kullanabilir. | **Adapter (uyarlayıcı)** kaynağın biçimini çağıranın beklediği sözleşmeye dönüştürür. Tasarımda `FixtureSearchAdapter` ve ilerideki izinli kaynak, `SearchProvider` sözleşmesinden aynı aday biçimini sunar. | UML'de tasarlanmış. Mevcut işleyici `discoverFixtures` işlevini doğrudan çağırır. Kodda sentetik gözlemler domain tipine dönüştürülür. Değiştirilebilir arama adaptörleri için eşleme ve hata sözleşmesi ayrıca sınanmalıdır. [Sınıf görünümü](class-diagram.md) · [Sentetik araştırma](../../apps/web/scripts/fixture-research.ts) |

## SOLID ilkelerinin projedeki karşılığı

| İlke | UC-01 örneği | Durum |
| --- | --- | --- |
| **S · Tek sorumluluk (SRP)** — Bir modülün değişim nedeni odaklı olmalı. | İşleyici işi alıp sonucu yazar. `evaluateFit` uygunluğu ve kanıt kapsamını hesaplar. Kuyruk davranışı değiştiğinde puan kuralı aynı kalabilir. | Kodda var. [İşleyici](../../apps/web/scripts/research-worker.ts) · [Puanlama](../../packages/domain/src/scoring.ts) |
| **O · Açık/kapalı (OCP)** — Tanımlı bir genişleme noktasına yeni davranış eklenebilmeli. | Aynı sözleşmeyle ikinci bir arama adaptörü eklendiğinde arama çağrısı değişmeden kalabilir. | Tasarım. Puanlayıcı tek hizmet ailesini destekler. Yeni aile için mevcut kodda değişiklik gerekebilir. [Sınıf görünümü](class-diagram.md) · [Desteklenmeyen aile testi](../../packages/domain/tests/scoring.test.ts) |
| **L · Liskov yerine geçme (LSP)** — Bir uygulama diğerinin yerine geldiğinde çağıranın dayandığı sözler korunmalı. | Her arama adaptörü aynı aday sözleşmesini ve boş sonuç ile kaynak hatasının ayrımını korumalı. Örneğin kaynak hatası, başarılı ve boş arama olarak dönmemeli. | Tasarım ve ilerideki kabul koşulu. İki arama uygulamasıyla ortak davranış testi henüz yok. [Çalışma profilleri](../architecture/execution-profiles.md) |
| **I · Arayüz ayrımı (ISP)** — Çağıran yalnız ihtiyaç duyduğu işlemlere bağımlı olmalı. | Aday arayan bileşenin `SearchProvider` sözleşmesi, sayfa alma ve taslak üretme sorumluluklarından ayrı tasarlanır. | Sağlayıcı sözleşmelerinin tasarım sınırı. [Sistem tasarımı](../architecture/system-design.md) · [Sağlayıcı paketi](../../packages/providers/README.md) |
| **D · Bağımlılığı tersine çevirme (DIP)** — Üst düzey iş kuralı dış bağlantının ayrıntılarına bağımlı olmamalı. | `evaluateFit`, domain tipleriyle tanımlı teklif ve gözlemleri alır. Çağıran değerlendirme zamanını girer. İş kuralı ağ, veri tabanı veya sağlayıcı SDK'sına ihtiyaç duymaz. | Domain sınırı kodda var. Araştırma işleyicisinin arama arayüzüne bağlanması UML tasarımıdır. [Puanlama](../../packages/domain/src/scoring.ts) · [ADR 0025](../architecture/adr/0025-domain-scoring-inputs.md) |

## Derste gösterilecek iki önce/sonra örneği

| Olası önce | Sonra | Kazanç ve bedel |
| --- | --- | --- |
| Ekran ve işleyici aynı kanıta ayrı ayrı puan verir. | Uygulanan akışta `evaluateFixtures`, gözlemleri `evaluateFit` işlevine verir. Ekran kaydedilen puan, kapsam ve gerekçeyi gösterir. | SRP ve DRY. İş kuralı tek noktada sınanır. Kural ve teklif sürümleri geçmiş sonuçları açıklamak için saklanır. [Puanlama kararı](../architecture/adr/0025-domain-scoring-inputs.md) |
| Araştırma işleyicisi doğrudan bir arama sağlayıcısının SDK'sına bağlanır. | Hedef UML'de `ResearchWorker → SearchProvider ← FixtureSearchAdapter`. | Adapter ile OCP, LSP, ISP ve DIP tartışılır. Sağlayıcı ayrıntısı sınırda kalır. Her adaptörün aday eşlemesi, boş sonuç ve hata davranışı ortak sözleşmeyle sınanır. [Sınıf görünümü](class-diagram.md) |

## Sunumda gösterilecek kanıt

1. **Kullanıcının hedefi.** UC-01 metninde teklif seçimi, araştırmayı kabul etme ve kota yetersizliği yolunu göster. Sequence diyagramında `202` kabul yanıtı ile sonradan yürüyen işi ayır. [Kullanım senaryosu](use-cases.md) · [Sıra diyagramı](research-sequence.md)
2. **Tekrarlanan istek.** Aynı anahtar ve içerik iki kez geldiğinde bir araştırma, bir rezervasyon ve bir iş satırı kaldığını sınayan veri tabanı vakasını göster. Bu vaka AC7 ile ilişkilidir. [Veri tabanı testi](../../scripts/test-database.mjs) · [İzlenebilirlik tablosu](../testing/research-traceability.md)
3. **Açıklanabilir puan.** Kodda `evaluateFit` girişinden gözlem kimliğine bağlı kural katkısına git. Bulunamayan veya erişilemeyen gözlemin katkı vermediği birim testi ve tarayıcıdaki kanıt geçişi AC3 ve AC5'i gösterir. [Puanlama testleri](../../packages/domain/tests/scoring.test.ts) · [Tarayıcı testleri](../../apps/web/tests/demo.spec.ts)

> Araştırmayı tek bir API isteğiyle başlatıyoruz. PostgreSQL, araştırma ve kota kaydıyla beraber işleyicinin sonradan alacağı kaydı da oluşturuyor. Puanlama kayıtlı gözlemlerden domain içinde yapılıyor, böylece puan kurallarını web uygulamasını açmadan sınayabiliyoruz. Arama sağlayıcısı değişimini UML'de Adapter ile tasarladık. Mevcut demo sentetik kaynağı doğrudan kullanıyor.

Çalışan örnekler yerel sentetik akışı kapsar. Ders tesliminin resmî rubriği ve çevrimdışı tam akış kabulü açık. [Ders kapsamı](../academic/course-and-capstone.md) · [Aktif iş](../operations/agent-handoff.md)

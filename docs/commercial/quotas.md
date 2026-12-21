# Kota ve maliyet sınırları

B3 yerel demoda çalışma alanı başına beş analiz hakkı tanımlar. Araştırmanın analiz tavanı kabul işleminde ayrılır. Aynı isteği tekrarlamak yeni hak ayırmaz. Aşağıdaki ticari ve sağlayıcı sınırları geliştirme politikasını tanımlar. [ADR 0026](../architecture/adr/0026-atomic-research-admission.md)

## Demo ve deneme

- M1 demo: live provider flagleri kapalı; gerçek API harcaması 0 hedefi. Yerel DB/Auth/görev/şablon ile ilk kurulum sonrası internet olmadan; dış hesap/kredi kartı/ücretsiz trial kotası gerekmemeli (ADR0021). Henüz uygulama testi yapılmadı.
- M3 önerilen deneme: hesap başına toplam 10 tamamlanmış firma analizi, 3 başarılı taslak; deneme kendiliğinden yenilenmez. Ticari kullanıcı davranışıyla revize edilir.
- Ücretli kota ve fiyat M4te maliyet/ödeme isteğine göre; sınırsız plan/overage/otomatik top-up yok.

## Teknik azami sınırlar

Bir run: en çok 6 search request, 50 aday, 20 analiz edilecek firma, hedef en çok 20 sonuç. Gerçek analiz limiti kalan kullanıcı kotasıyla daha düşük olabilir. Arayüz hedef sonuç ile incelenecek firma tavanını ayrı açıklar. Eşik üstü sonuç garantisi yok.
Firma başına 4 sayfa, derinlik 1, 3 redirect, decoded 512 KiB/sayfa ve 2 MiB/firma; HTML dışı dosyalar reddedilir. HTTP istek timeout 15s, firma deadline 90s, run deadline 10dk. Aynı origine eşzamanlı 1 istek, en az 2s aralık; toplam crawl concurrency 3, tenant başına 1 aktif run. Robots isteği de ağ/gider sayacına girer; tavanları aşmaz.
Çıkarma: firma başına en çok 6.000 input + 1.200 output token; taslak başına 2.000 input + 600 output. Bir şema onarım denemesi dahil en çok 2 model attempt; harcama rezervasyonu bunu kapsar. SDK retry dahil HTTP/model transient hata en çok 2 toplam attempt/adım. Pahalı otomatik model fallback yok. Browser flag kapalı; açılması yeni ölçüm/kota kararı ister.

## Rezervasyon ve fatura ayrımı

Başlamadan kullanıcı hakkı ve global sağlayıcı bütçesi atomik ayrılır. Her dış çağrı önce kalan tavanı kontrol eder. Başarıda gerçekleşen kullanıcı tüketimi kesinleşir; kullanılmayan rezervasyon serbest kalır. Tamamlanmış analiz uygunluk eşiğini geçmese de tüketimdir; bu önceden açıklanır. Salt fetch/policy/provider başarısızlığı kullanıcı analiz hakkını tüketmez. Sağlayıcı başarısız çağrı için ücret aldıysa gider ledgerında kalır.

Aynı idempotency key yeniden tüketmez. Yeni bilinçli araştırma yeni hak kullanır. Rezervasyonun timeout/worker-crash sonrası uzlaştırıcısı olmalı; açık rezervasyon sonsuza kadar kalmaz. İptalde yeni çağrı yok; uçuşta tüketim uzlaştırılır.

B5 yerel demoda değerlendirilmiş aday sayısını hak tüketimi olarak kesinleştirir. Eşik altındaki tamamlanmış değerlendirme sayılır. Ulaşılamayan örnek kaynak, boş keşif ve yayın öncesi iptal hak tüketmez. Süresi dolan iş üç denemeden sonra başarısız olur ve ayrılan hak serbest kalır. [ADR 0028](../architecture/adr/0028-local-fixture-research-worker.md)

## Global sınır

Canlı enable için `GLOBAL_DAILY_BUDGET_USD`, `GLOBAL_MONTHLY_BUDGET_USD`, tenant günlük ceiling, aktif job ve provider hesap limitleri operatör tarafından açıkça belirlenmeli; boşsa kapalı. Örnek tutar harcama izni değildir. Bütçe %80de uyarı, %100de yeni çağrı durur; çalışan işte ayrılmış bütçe aşılmaz. Tahmin/bakiye belirsizse yeni ücretli çağrı fail closed.

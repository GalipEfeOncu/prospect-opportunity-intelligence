# Yol haritası ve geçiş kapıları

Takvim tahmini yerine kanıtla ilerle. Her aşama: planlandı / devam ediyor / doğrulandı. 2026-10-05 itibarıyla uygulama yok.

## M0 — Ürün ve mühendislik temeli

Çıktı: tutarlı kapsam, ADR'ler, UI/UX planı, veri/ödeme sınırları, öğrenme ve akademik düzen.
Bitiş: belge bağlantıları ve tutarlılık kontrolü, açık kararların sahipleri. Durum: belge düzeyinde doğrulandı; denetim kaydı [M0 kontrol notunda](../engineering/reviews/2026-10-05-foundation.md). Pazar/sağlayıcı onayı anlamına gelmez.

## M1 — Sentetik uçtan uca demo

Teklif → simüle keşif → kanıt/puan → seçim → taslak → silme. Kilitli bağımlılıklar, yerel DB, sentetik fixture adaptörleri, profesyonel uygulama kabuğu. Gerçek ödeme/AI/tarama kapalı.
Bitiş: kurulum sonrası internet kapalı yeniden başlatma ve ana akış, sıfır harici provider çağrısı; MVP AC1, AC3–AC10 için ilgili demo kontrolleri; erişilebilir temel ekranlar, ilk test/build sonuçları, kullanıcının akışı anlatabileceği ders notu. Canlı kaynak doğrulaması burada aranmaz.

## M2 — Sınırlı gerçek analiz ve teknik deney

Önce kaynak kaydı ve kota → izinli/uygun küçük örneklem → HTTP çıkarma → model karşılaştırması → yalnızca gerekli browser fallback. Keşif, yazılı saklama/çıktı hakkı netleşen sağlayıcıda açılır; bloke olursa manuel izinli domainlerle teknik çalışma devam eder, keşif tamamlandı sayılmaz.
Bitiş: tüm teknik kabul koşulları, SSRF/tenant/silme testleri; deney protokolündeki sonuç raporu. Model değerlendirmesi için canlı harcama ayrıca yetkilendirilmeli.

## M3 — Davetli ücretsiz kullanıcı pilotu

Hedef 8 gerçek ajans/bağımsız satıcı (5–10 aralığı), kaynak hakkı uygun 100–200 firma; ikinci kullanım 14 gün izlenir.
Bitiş: en az 5/8 kişinin 3+ adayı seçmesi, 4/8 kişinin ikinci araştırmayı gerçekten tamamlaması, kanıt ve hata değerlendirmesi. Sayılar karar eşiğidir, başarı tahmini değildir. 8 kişi bulunmazsa eşikleri sonradan başarılı gösterecek biçimde değiştirme; yeni planı deneyden önce kaydet.
Başarısızlık: ticari genişlemeyi durdur, tek düzeltme deneyi planla; akademik/portföy çalışması devam edebilir.

## M4 — Ücretli pilot ve sınırlı ticari yayın

Ön koşul: M2 teknik ve M3 davranış kanıtı; satıcı hesap kabulü, vergi/belge düzeni görüşü, sağlayıcı/veri sözleşmeleri, doğrulanmış restore ve ödeme sandbox testleri. Production yayın ve tahsilat için açık yetki.
Bitiş: ilk 2–3 gerçek ücretli müşteri ve sonraki ödeme/yenileme gözlemi; net gelir/maliyet raporu. 10–20 müşteri bundan sonraki hedef, garanti değil.

## M5 — Pazar araştırması ve tekrar değer

En az iki desteklenen hizmet rubriği, aynı örneklem/kapsam ile karşılaştırma; örneklem yanlılığı gösterimi. Kaydedilmiş araştırma, yeniden analiz, değişiklik uyarısı yalnızca tekrarlı kullanım değer gösterirse. “En çok satılacak ürün” yerine gözlenen hizmet fırsatları.

## Her aşamanın teslimi

Çalışan parça veya somut belge + komut/sonuç + kısa teknik açıklama + öğrenme notu + kalan risk. Tekrar gereksiz onay isteme; mevcut yetki içinde ilerle. Geçiş kanıtı olmayan aşamayı tamamlandı işaretleme.

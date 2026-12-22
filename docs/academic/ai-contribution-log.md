# AI katkı ve insan doğrulama kaydı

## 2026-12-22 — UC-01 tasarım kalıpları ve SOLID

- İnsan: kullanılan kalıpların probleme göre gerekçesini, SOLID ilkelerini ve ders hedeflerine göre ilerlemeyi istedi.
- Agent: kod ve test kaynaklarını mevcut UML ve ADR'lerle karşılaştırdı. [Ders özeti](../design/patterns-and-solid.md) ve [öğrenme kaydını](../learning/sessions/2026-12-22-course-solid-patterns.md) hazırladı.
- Öğrenci savunması veya öğretim üyesi değerlendirmesi henüz yapılmadı. Çalışma ders belgeleriyle sınırlıydı. Komut sonuçları oturum kaydında.

## 2026-12-21 — M1 B6.1 PR inceleme düzeltmeleri

- İnsan, PR #5'teki uzun alıntı ve tutarlılık bulgularının aynı dalda düzeltilmesini, kontrollerin çalışmasını ve birleşme kararının ekipte kalmasını istedi.
- Codex gövde sınırını ve veri tabanındaki tutarlılık kontrolünü güncelledi, sentetik testleri genişletti ve karar notunu güncelledi. Ekip incelemesi PR'da bekliyor. [Oturum kaydı](../learning/sessions/2026-12-21-m1-b6-1-draft-review-fixes.md)

## 2026-12-20 — M1 B6.1 kanıta bağlı taslak

- İnsan: B6.1'in yalnız bu işle sınırlı yapılmasını, planın onaylanmasını, istemciden gelen metnin geçerli bir gözleme bağlanıp kaydedilememesini, dayanağın süresi dolarsa taslağın ne göstereceğinin belirlenip belgelenmesini, mevcut demo verisinin silinmemesini, push ve PR açılmamasını istedi.
- Agent: planı hazırladı. ADR 0031'i, migration'ı (veri tabanında metin üretimi, tetikleyiciler, tek yazma fonksiyonu), `reviewDraft` domain fonksiyonunu, sunucu eylemini, aday paneli ve taslak ekranını, DB/domain/tarayıcı testlerini ve belge güncellemelerini yazdı. Testleri geçici veri tabanlarında çalıştırdı, kendi hatalarını (SQL söz dizimi, PostgREST ilişki gömme, test kapsamı) düzeltti. Tasarım kararlarını (metni veri tabanında üretme, süre dolumunu açılışta hesaplama) kendisi önerdi ve gerekçelerini ADR'ye yazdı.
- İnsan tarafından yapılmayan: kod, SQL ve ekran incelemesi, kavrayış doğrulaması, kullanıcı denemesi. Ekran görüntülerine agent baktı. İnsan incelemesi PR açıldıktan sonra ekipte olacak. Şablon cümleleri sentetik demo içindir, dil kalitesi bağımsız değerlendirilmedi. [Oturum ve kanıt](../learning/sessions/2026-12-20-m1-b6-1-evidence-draft.md)

## 2026-12-15 — Ekip devri

- İnsan, proje geçmişini tek tek okumadan sıradaki işi sürdürebilen bir başlangıç ve commit'leri birlikte inceleme akışı istedi.
- Ajan, aktif iş kaydını ve ekip inceleme yönergelerini yazdı. Temiz yerel kopyada doküman yolunu doğruladı. Gelecek B6 çalışmasının insan incelemesi henüz yapılmadı. [Oturum ve kanıt](../learning/sessions/2026-12-15-team-handoff.md)

## 2026-12-11 — M1 B5 yerel örnek araştırma

- İnsan: örnek araştırmayı çalıştırma, puan ve kanıt ilişkisini `prospect-ui` ile gösterme, test etme ve küçük commit'lerle `main`e gönderme isteğini verdi.
- Agent: yerel işleyiciyi, iş sahipliği ve kota uzlaştırmasını, puanla ilişkili gözlem panelini ve ilgili testleri uyguladı. [Oturum ve kanıt](../learning/sessions/2026-12-11-m1-b5-fixture-research.md)
- Örnekler sentetiktir. Bağımsız pazar, kullanıcı veya model değerlendirmesi yapılmadı.

## 2026-12-11 — M1 B4 çalışma alanı ve formlar

- İnsan: B3 sonrası aynı uygulama, kontrol ve küçük `main` commit'leri düzeniyle devam edilmesini istedi.
- Agent: Türkçe çalışma alanını, teklif sürümleme fonksiyonunu, teklif ve araştırma rotalarını, form akışını ve ayrı Ayarlar ekranını hazırladı. Masaüstü ve 390 pikselde tarayıcı testlerini, veri tabanı kontrollerini ve tasarım izlenebilirliğini tamamladı. [Oturum ve kanıt](../learning/sessions/2026-12-11-m1-b4-workspace-forms.md)
- İnsan, görsel dilin genel AI arayüz şablonlarından ayrılmasını istedi ve beceri seçimini agent'a bıraktı. Agent mevcut seçenekleri inceleyip [Prospect UI becerisini](../../.agents/skills/prospect-ui/SKILL.md) oluşturdu ve araştırma geçmişine uyguladı.
- Araştırma sonucu, bağımsız kullanılabilirlik çalışması ve canlı veri deneyi bu oturumun dışındadır.

## 2026-12-11 — M1 B3 çalışma alanı ve araştırma kabulü

- İnsan: iki örnek hesabın veri ayrımının ve tekrarlanan isteğin ikinci iş veya kota kaydı üretmediğinin test edilmesini istedi. Küçük commit ve doğrudan `main` akışını sürdürdü.
- Agent: tenant politikaları, SQL işlem sınırı, başlangıç verileri ve bağımsız geçici Supabase testi hazırladı. Gerçek yerel Auth oturumlarıyla veri ayrımını, eşzamanlı tekrarı, kota yarışını ve geri almayı doğruladı. Tasarım ve test bağlantılarını ADR 0026 ile güncelledi. [Oturum ve kanıt](../learning/sessions/2026-12-11-m1-b3-research-admission.md)
- Araştırma yürütücüsü, iptal, silme ve taslak akışı sonraki aşamalardadır. Test verileri sentetiktir.

## 2026-12-11 — M1 B2 teklif ve puanlama

- İnsan: M1 B1 sonrası aynı küçük commit, kontrol ve sade anlatım düzeniyle ilerlenmesini istedi.
- Agent: teklif sürümünü, kaynak izli gözlemi ve deterministik puanlamayı uyguladı. ADR 0025, ders tasarımı ve kabul testleri arasındaki bağlantıları güncelledi. Yerelde 12 sentetik test geçti. [Oturum ve kanıt](../learning/sessions/2026-12-11-m1-b2-domain-scoring.md)
- Piyasa verisiyle ölçüm, bağımsız insan etiketi ve araştırma sonuç ekranı bu oturumun dışında kaldı.

## 2026-12-11 — M1 B1 yerel uygulama

- İnsan: B1 için yerelde çalışan uygulama, kontroller, küçük `main` commit'leri ve sade anlatım istedi.
- Agent: Next.js ve Supabase temelini, SQL erişim kurallarını, CI ve testleri hazırladı. Loopback portunu ve boş veri tabanından kurulumu doğruladı. Temiz kurulum, birim testleri, masaüstü ve 390 piksel tarayıcı testleri geçti. [Komutlar ve veri akışı](../learning/sessions/2026-12-11-m1-b1-local-web.md)
- Bağımsız öğrenci kod incelemesi, hoca değerlendirmesi, B7 çevrimdışı tam akış ve canlı veri deneyi yürütülmedi.

## 2026-12-10 — UC-01 tasarım paketi

- İnsan: dersle uyumlu dokümantasyon ve diyagramların hazırlanmasını, araçların araştırılmasını ve değişikliklerin düzenli Git commit'leriyle yayımlanmasını istedi.
- Agent: kullanım senaryosu, üç UML kaynağı ve önizlemesi, iki tasarım alternatifi, gereksinim-test tablosu ve yerel çizim ADR'sini hazırladı. UML görsellerini sözleşmelerle karşılaştırdı, sözdizimi ve belge kontrolünü çalıştırdı. [Tasarım dizini](../design/README.md)
- Dersin dönem teslim koşulları ve bağımsız insan incelemesi henüz doğrulanmadı. Uygulama testi veya canlı kaynak deneyi çalıştırılmadı.

## 2026-12-10 — Ders slaytları ve belge planı

- İnsan: YMH 311 dersinin beş PDF dosyasını sağladı ve Prospect için ders temelli profesyonel yapı ile belge envanteri istedi.
- Agent: 240 PDF sayfasının metnini çıkardı, sayfa görsellerini gözden geçirdi ve ders örneklerini mevcut ürün/mimari kararlarına eşledi. [Ders ve bitirme kapsamındaki](course-and-capstone.md) ders bölümüne belge planı, önerilen UML senaryosu, desen/ilke örnekleri ve gereksinim-karar-test bağlantıları ekledi.
- Üniversite ders kayıt sistemi laboratuvarının teslim koşulları kaynak olarak kullanıldı. Prospect için resmî dönem projesi rubriği ve insan/hoca değerlendirmesi doğrulanmadı. UML çizimleri, çalışma zamanı, uygulama testleri ve deney sonuçları bu oturumda üretilmedi.

## 2026-10-17 — Ders kayıt metni

- İnsan: yazılım tasarım mimarisi dersi için grup adı, proje adı ve açıklama önerisi istedi.
- Agent: mevcut ürün/yol haritası/ders kapsamını okuyarak kısa form metni hazırladı. Prospect Lab grup adı öneridir; kullanıcı seçimi veya hoca onayı değildir.
- Ürün/ADR kapsamı, uygulama ve deney değişmedi. Çalışan uygulama yok; belge kontrolleri MEMORY kaydında. Uygun yazım tarzı aracı mevcut olmadığından kullanıcının konuşmadaki doğrudan anlatımı esas alındı.

## 2026-10-11 — İlk ders proje tanıtımı

- İnsan: ilk derste proje niyetinin anlatılacağını, dönem sonunda mimari/tasarımın değerlendirileceğini ve bitmiş ürün istenmediğini açıkladı; ilk hafta PDF notunu sağladı.
- Agent: 40 sayfalık ders notu ve mevcut ürün/mimari/akademik belgeleri okuyarak kısa konuşma metni, örnek akış ve dönem sonu çıktı önerileri hazırladı. PDF içindeki etkinlikler kullanıcı talimatı olarak uygulanmadı.
- Teslim koşulları hocadan bağımsız doğrulanmadı; öneriler resmî rubrik değildir. Uygulama, deney, öğrenci kavrayış değerlendirmesi veya ürün/ADR değişimi yapılmadı. Belge kontrolü sonuçları MEMORY oturum kaydında.

## 2026-10-09 — 2209-A uygunluk değerlendirmesi

- İnsan: bütün projenin anlaşılmasını, 2209-A risklerinin ve yeni proje alternatifinin değerlendirilmesini istedi.
- Agent: ürün/mimari/veri/güvenlik/deney belgelerini ve resmî 2026 çağrı, içerik notu, ÜYZ koşullarını inceledi; kaynaklı değerlendirme ve dar araştırma önerisi hazırladı.
- Danışman incelemesi, bilimsel literatür taraması, bağımsız etiketleme ve deney yapılmadı. Yeni kapsam kabul edilmedi; çalışan uygulama veya kabul olasılığı iddia edilmedi. Belge kontrolünün komut/exit sonucu MEMORY oturum kaydında.

## 2026-10-05 — Temel yeniden düzenleme

- İnsan: ürün vizyonu, iki kullanım modu, CV/öğrenme/akademik/ticari amaçlar, profesyonel UI ve sade anlatım beklentisini tanımladı; yönü onayladı.
- Agent: mevcut belgeleri inceledi, resmi kaynakları araştırdı, kapsam/mimari/ADR/deney/UI/öğrenme belgelerini düzenledi ve belge kontrollerini hazırladı.
- İnsan tarafından henüz yapılmayan: model çıktısı etiketleme, UI kullanım testi, kod kavrayış gösterimi, müşteri araştırması, muhasebe görüşü.
- Uygulama/deney: uygulama kodu veya model benchmark sonucu yok. Belge doğrulaması uygulama testi değildir.

Her uygulama değişikliğinde tarih, görev, agent katkısı, insan incelemesi, komut/sonuç, hatalar ve düzeltmeler eklenir. Gizli chain-of-thought değil; gözlemlenebilir karar/işlem/çıktı kaydı tutulur. Kurumun AI beyan kuralı bu genel şablona üstün gelir.

## 2026-10-05 — GitHub hazırlığı

- İnsan: GitHub deposunun oluşturulmasını istedi; kaynak görünürlüğünü ve web ürün biçimini sordu.
- Agent: resmi GitHub kaynaklarını kontrol etti, private repo oluşturdu, ADR0019, CI, PR/öğrenme belgelerini hazırladı; ayar ve komut sonuçları operasyon kaydında.
- İnsan bağımsız kod incelemesi veya kavrayış doğrulaması yapılmadı. Çalışan uygulama ve deployment yok.

## 2026-10-07 — Ücretsiz sunum ve akademik kapsam

- İnsan: Gemini'yi reddetti; ücretsiz çalışabilen sunumla ticari altyapıya geçebilen ortak tasarım istedi. Fırat Üniversitesi Yazılım Mühendisliği mimari dersi ve bitirmede proje kalitesini sordu; aynı projeyi devam ettirmeyi sorun olarak görmediğini açıkladı.
- Agent: iki superseding ADR, demo/live kabul ve veri kökeni sözleşmesi, güncel model değerlendirmesi, ders/bitirme kapsamı ve öğrenme notunu hazırladı. Yerel çalışma olanağını resmi Next/Supabase belgelerinden kontrol etti.
- Uygulama, benchmark, ücretsiz çalışma provası veya öğrenci kavrayış testi yapılmadı; belge doğrulaması runtime kanıtı değildir.

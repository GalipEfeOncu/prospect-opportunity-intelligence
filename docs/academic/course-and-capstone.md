# Mimari dersi ve bitirme projesi için kapsam

2026-10-07. Kullanıcı Fırat Üniversitesi Yazılım Mühendisliğinde okuyor; aynı projeyi devam ettirmeyi sorun olarak görmüyor ve proje kalitesini soruyor. Bu belge bir kurum yönetmeliği incelemesi veya hocadan alınmış onay değildir; kalite ve teslim kapsamı önerisidir. Uygulama/deney sonucu henüz yok.

## Yazılım tasarımı ve mimarisi dersi

2026-12-10 ders incelemesi. Prospect için ders çalışması, ajansın **firma araştırması başlatması** etrafında kurulur. [UC-01 tasarım paketi](../design/README.md) kullanıcı hedefini, tasarım modelini ve mimari kararları doğrulama planıyla birlikte gösterir. Sonuç inceleme ve seçilen firmaya taslak hazırlama, sistem sınırında ayrı kullanıcı hedefleri olarak görünür. Çalışan uygulama ve dönem sonu teslim rubriği henüz doğrulanmadı.

### Slaytlarla eşleştirme

Sayfa numaraları PDF görüntüleyicisindeki sırayı kullanır. Kaynaklar Doç. Dr. Bihter Daş'ın kullanıcı tarafından paylaşılan YMH 311 ders slaytlarıdır.

| Kaynak | Derste işlenen | Prospect'te tutulacak karşılık |
| --- | --- | --- |
| `hafta-1.pdf`, s. 9–11, 16–24, 25–33 | Yapı, karar, gerekçe, kalite özellikleri, seçeneklerin bedeli, doğrulama ve teknik borç | Mimari genel görünüm, ölçülebilir kalite senaryoları, ADR dizini, teknik borç kaydı ve uygulandığında test sonuçları. |
| `hafta-2A.pdf`, s. 5, 6–17, 19–32, 38–41 | UML sınıf diyagramı, soyutlama, kapsülleme, uyum, bağımlılık, ilişkiler ve çokluk | Araştırma dilimindeki sınıf ve arayüzler. Sorumluluk, alan, işlem, görünürlük ve ilişki çokluğu iş kurallarıyla açıklanır. |
| `hafta-2B.pdf`, s. 3–13, 17–26, 29–31 | Aktör ve sistem sınırı, kullanım senaryosu metni, zaman sıralı mesajlar ve koşullu akışlar | Bir kullanım senaryosu diyagramı, seçilen senaryonun yazılı açıklaması ve aynı senaryonun sıra diyagramı. |
| `hafta-3.pdf`, s. 6–33, 36–39 | SOLID, DRY, KISS, YAGNI ve değiştirme maliyeti | Sorumlulukların ve bağımlılıkların tasarım gerekçesi. İki kısa önce/sonra örneği, her birinde ilgili ilke ve getirdiği bedel. |
| `hafta-6.pdf`, s. 26–39, 50–59, 60–82 | Yapısal desenleri probleme göre seçme | Sağlayıcı sınırında Adapter. Tek giriş birden çok alt sistemi koordine edecekse mevcut uygulama servisinde Facade yaklaşımını değerlendir. |

**Slaytlardaki açık teslim örneği.** 2A s. 41, üniversite ders kayıt sistemi mini laboratuvarı için bir sınıf diyagramı ve 5–8 cümlelik tasarım gerekçesi ister. 2B s. 31, aynı laboratuvar için bir Use Case diyagramı, bir kullanım senaryosu metni, bir Sequence diyagramı ve önceki Class diyagramını ister. 3. hafta s. 39'daki ödev iki önce/sonra tasarım örneğiyle ilkenin ve bedelinin açıklanmasını ister. Bu maddeler ilgili laboratuvarların kapsamına aittir. Prospect dönem projesinin resmî teslim listesi ve aktör/sınıf sayıları paylaşılan belgelerle doğrulanmadı.

### Önerilen yazılım yapısı

Mevcut modüler monolit kararı, tek ürün içinde sorumlulukları ayırır. `apps/web` ekranı, API'yi ve araştırma akışının koordinasyonunu üstlenir. `packages/domain` teklif, kanıt ve puanlama kurallarını tutar. `packages/providers` veri ve iş yürütücüsü gibi dış bağlantıların sözleşmelerini ve uygulanışlarını taşır. `packages/evaluation` sentetik değerlendirme örneklerini ve test düzenini tutar. Puanlama çekirdeği ağ, veri tabanı ve model SDK'sı kullanmadan çalışacak şekilde tasarlanmıştır. [Sistem tasarımı](../architecture/system-design.md), [ADR 0002](../architecture/adr/0002-backend-framework.md)

- **Sorumluluk ve tek kaynak.** Teklif sürümünü bağlama, araştırma başlatma ve gözlem puanlama ayrı işlere hizmet eder. Puan kuralı `domain` içinde bir kez tanımlanır. Ekran o kuralın sonucunu gösterir. Bu, SOLID'in tek sorumluluk ilkesini ve DRY'ın aynı kuralı tek yerde tutma hedefini somutlaştırır. [Puanlama sözleşmesi](../product/scoring.md)
- **Bağımlılık ve Adapter.** İş akışı beklediği `SearchProvider` sözleşmesini çağırır. Yerel kaynak adaptörü örnek kayıtları bu sözleşmenin aday biçimine dönüştürür. İleride izinli bir keşif sağlayıcısı kendi yanıt biçimini aynı sözleşmeye uyarlar. Böylece iş akışı sağlayıcının teknik ayrıntılarından bağımsız kalır. Her adaptörün sözleşme ve hata davranışı doğrulanmalıdır. [Çalışma profilleri](../architecture/execution-profiles.md)
- **Koordinasyon ve sadelik.** Araştırma API'si tek giriş sunar. Uygulama servisi yetki, kota ve iş kaydını koordine eder. Bu sınır Facade fikrini gösterebilir. Bir ek sınıf ancak uygulamada ihtiyaç doğarsa açılır. Proxy, Decorator, Bridge, Composite ve Flyweight için mevcut M1 akışında ayrı desen katmanı gerektiren bir ihtiyaç belirlenmedi. [ADR 0004](../architecture/adr/0004-background-jobs.md), [M1 iş sırası](../product/implementation-backlog.md)

### Belge envanteri ve çalışma sırası

| Öncelik | Belge | Depodaki durum ve iş |
| --- | --- | --- |
| 1 | Problem, kapsam, gereksinimler ve kabul koşulları | [MVP kapsamını](../product/mvp.md) ve [akışları](../product/workflows.md) kaynak al. Ders rehberinde tek araştırma için kullanıcı hedefini, kapsamı ve ilgili kabul koşullarını işaretle. |
| 2 | Use Case diyagramı ve `UC-01` senaryo metni | [Kullanım senaryosu](../design/use-cases.md) hazır. Diyagram hedefi, aktörü ve sistem sınırını gösterir. Metin temel ve alternatif akışları açıklar. |
| 3 | UML Class ve Sequence diyagramları | [Class](../design/class-diagram.md) ve [Sequence](../design/research-sequence.md) çizimleri hazır. [Veri modeli](../database/data-model.md) ve [API sözleşmesi](../api/contract.md) ortak isimleri ve kuralları besler. |
| 4 | Mimari görünüm ve kararlar | [Mimari özeti](../architecture/system-design.md) ve [ADR dizinini](../architecture/adr/README.md) koru. Ders için öncelikli savunu `0002` modüler monolit, `0004` arka plan işi, `0013` kural tabanlı kanıt/puan. `0021` yerel demo tasarımını ve karar değişiminin tarihçesini gösterir. C4 veya ek ER diyagramı ihtiyaç halinde destekleyici görünüm olabilir. |
| 5 | Tasarım ilkeleri ve desen gerekçesi | İki tasarım alternatifi [sınıf görünümünde](../design/class-diagram.md) yer alır. Örnekler sağlayıcıya doğrudan bağımlılık ve farklı katmanlara dağılmış puan kuralı üzerinedir. |
| 6 | API, veri, ekran, güvenlik ve borç | [API sözleşmesi](../api/contract.md), [veri modeli](../database/data-model.md), [ekran şartnamesi](../design/experience-spec.md), [tehdit modeli](../security/threat-model.md), [risk kaydı](../engineering/risk-register.md) ve [teknik borç](../engineering/technical-debt.md) kendi konularının kaynağı olarak durur. Ders özetinden ilgili bölümlere bağlantı verilir. |
| 7 | İzlenebilirlik, doğrulama ve sunum | [İzlenebilirlik tablosu](../testing/research-traceability.md) gereksinimleri tasarım kararı ve beklenen testle ilişkilendirir. Kurulum, ekran ve test kanıtı uygulama ortaya çıktığında [test stratejisine](../testing/strategy.md) göre kaydedilir. [Rapor iskeleti](report-outline.md) ve [AI katkı kaydı](ai-contribution-log.md) ders çıktısını tamamlar. |

`UC-01` için ilk taslakta kullanıcı teklifi ve hedefi seçer, araştırmayı başlatır ve iş kimliğini alır. Kota doluysa istek reddedilir. Aynı istek anahtarı ve aynı içerik yinelenirse var olan iş döner. Sıra diyagramı, senkron kabul yanıtından sonra yürütülen asenkron keşif ve puanlamayı ayırır. `[kota yeterli]` gibi bir koşul ve `202 + run_id` gibi bir yanıt diyagramda gösterilebilir. Sınıf modelinde `OfferVersion`, `AnalysisRun`, `DiscoveryCandidate`, `Observation`, `OpportunityScore` ve `Draft` ana adaylardır. Bir araştırma tam olarak bir teklif sürümüne bağlanır. Bir araştırmanın aday sayısı sıfır veya daha çok olabilir. Nihai sınıf ve işlem adları tasarım ve uygulamayla birlikte doğrulanır. [API sözleşmesi](../api/contract.md), [veri modeli](../database/data-model.md)

### Karar ve doğrulama kaydı

ADR kısa ve tek karar odaklı kalmalı. Başlık, tarih, durum ve sahip bilgisine bağlam, kalite gereksinimi, makul seçenekler, seçim gerekçesi ve olumlu/olumsuz sonuçlar eklenir. Depodaki mevcut şablon geri dönüşü ve kararın ne zaman yeniden açılacağını da ister. İlgili gereksinim, diyagram ve varsa doğrulama sonucu bağlantıyla gösterilir. Kabul edilmiş bir karar değiştiğinde yeni numara açılır ve iki kayıt birbirine bağlanır. [ADR şablonu](../architecture/adr/000-template.md), [ADR 0021'in geçmişi](../architecture/adr/0021-zero-provider-cost-demo.md)

İzlenebilirlik, bir gereksinimin tasarımda nerede karşılandığını ve hangi kontrolle doğrulanacağını takip edebilmektir. Tek kota rezervasyonu, çalışma alanları arasında erişim reddi ve internetsiz sunum için [beklenen kontroller](../testing/research-traceability.md) kaydedildi. Sonraki iş M1 B1 yerel uygulama temelidir. Uygulama ilerledikçe ilgili belge ve doğrulama sonucu güncellenir. [M0 ve M1 kapanış koşulları](../product/roadmap.md)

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

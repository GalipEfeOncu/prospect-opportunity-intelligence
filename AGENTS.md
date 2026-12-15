# Agent çalışma protokolü

## Başlangıç ve yetki

Her oturumda `MEMORY.md` dosyasının `Current state` bölümünü, bu dosyayı ve `README.md` dosyasını oku. Ardından [aktif işe](docs/operations/agent-handoff.md) geç ve yalnız o işin okuma listesini izle. MEMORY geçmişini ihtiyaç duyduğun karar veya hata için aç. Kullanıcının açık isteği önceliklidir. İşin kimliğini ve tamamlanması için gereken kanıtı başta belirt.

Kullanıcı **“devam et”** derse önce çalışma ağacını ve uzak durumu kontrol et. Güncel `origin/main` üzerindeki [aktif işi](docs/operations/agent-handoff.md) ve o işin mevcut dalını/PR'ını bul. Hazırsa uygula, yarımsa aynı dalda sürdür, insan incelemesindeyse sonucu paylaş ve bekle. İnceleme veya CI geri bildirimiyle gelen kapsam içi düzeltmeleri aynı dalda yap. Sonraki işe, mevcut iş `main`e alındıktan sonra geç.

Kullanıcı hedefleri birlikte korunur: öğrenme, CV, okul/yarışma, satılabilir ürün. Müşteri doğrulaması sentetik prototip/öğrenmeyi engellemez; ticari genişleme ayrı kapıdır. [Yol haritası](docs/product/roadmap.md) geçerlidir. Bir aşamanın eksik koşulunu tamamlandı ilan etme.

## Çalışma sırası

1. İlgili ürün, ADR, API/veri, tasarım ve deney belgesini oku.
2. Davranış/veri/maliyet/güvenlik/kabul değişiminde önce belge ve gerekliyse ADR.
3. Küçük ve tek sonuçlu işi uygula; ilgisiz değişiklikleri koru.
4. Kapsamlı zorunlu kontrolleri çalıştır; exit status bilinmeden geçti deme.
5. Aşağıdaki sade anlatım ve öğrenme kaydıyla kapat.

Yetkilendirilmiş rutin/reversible işleri her adımda tekrar onaya bağlama. Canlı kaynak toplama/genişletme, kişi verisi zenginleştirme, mesaj gönderimi, production yayın, tahsilat/ücretli satın alma ve destructive live migration açık kapsam/yetki ister. Provider flagi veya dokümante bütçe harcama yetkisi değildir. Secret/KYC/şifre isteme veya loglama; güvenli kullanıcı/sağlayıcı akışı kullan.

Yerel kontrollerden sonra küçük commit'leri iş dalına gönder ve tek bir taslak PR aç veya mevcut PR'ı güncelle. GitHub'daki commit ve CI sonucunu doğrula. Birleştirme, ekip incelemesinden sonra ekibe aittir. Doğrudan `main`e gönderim için kullanıcının o işe özel talimatı gerekir. [GitHub çalışma düzeni](docs/operations/github-workflow.md)

## Anlatarak geliştirme — zorunlu

Her anlamlı iş tamamlandığında sade Türkçeyle: **ne değişti → yeni kavramın anlamı → bizde nasıl/nerede kullanıldı → nasıl doğrulandı → kalan sınır/sıradaki adım**. Genelde 5–10 kısa cümle; uzun ders chat'e dökülmez. Kavramı ilk kullanımda açıkla, dosyaya link ver. Planlanan, uygulanan ve test edilen ayrı belirtilir.
Yeni teknik kavramlar `docs/learning/glossary.md`; oturumda gerçekten yapılanlar `docs/learning/sessions/` altında şablona göre. Kullanıcının anladığını varsayma; isteğe bağlı bir düşünme sorusu olabilir, işi durduran sınav değil. Akademik katkı değişirse `docs/academic/ai-contribution-log.md` güncelle. Modelin gizli düşünce zinciri değil, kararın açık gerekçesi kaydedilir.

## ADR ve mühendislik

Framework/runtime, veri/provider, queue, scraping, AI, deployment, auth/tenant, analytics, build tooling, contract, retention, ödeme veya cost exposure değişiminde ADR. Zorunlu alanlar: status, context, options considered, decision, consequences, rollback, revisit trigger. Accepted tasarım uygulanmış/onaylı production demek değildir. Accepted karar değiştirilirse yeni ADR ile supersede et; öneri geçmişi kaybolmasın.

Modüler monolit; domain saf, provider I/O ayrı. Mikroservis/vector/Redis/ORM veya yeni bağımlılık yalnız somut ihtiyaçla. Tam runtime/package-manager pin, lockfile, dependency gerekçesi/lisans/güvenlik incelemesi. Yeni borç: severity, impact, owner, status, introduced-by, paydown trigger ile technical-debt kaydı.

Her firma/eksiklik iddiası URL+zaman+kaynak+yöntem+güven/kapsam taşır. Gözlem, çıkarım, bilinmeyen ayrı. 70/100 satın alma yüzdesi değil. not_detected eksiklik puanı kazandırmaz. AI sayısal puan belirlemez; kanıtsız taslak iddiası üretilmez. Search/snippet bulgu kanıtı sayılmaz.

Kaynak hakları/robots/rate limit, SSRF, provider token/byte/time/global budget ve tenant sınırları baştan. CAPTCHA/login/anti-bot aşma yok. Kişisel alıcı email/telefon toplama yok; draft gönderim değildir. Canlı providerlar varsayılan kapalı. Gerçek firma/kişisel veri fixture veya Git'e yazılmaz.

## UI/UX

Prospect ekranı tasarlarken, iyileştirirken veya görsel inceleme yaparken [prospect-ui](.agents/skills/prospect-ui/SKILL.md) becerisini kullan.

`PRODUCT.md`, `DESIGN.md`, `docs/design/experience-spec.md` oku. İş menüsü ve hesap tercihlerini ayır; tema/dil Ayarlar altında. Genel AI dashboardu, dekoratif KPIlar, sahte sosyal kanıt yok. Kanıt/uygunluk/taslak ilişkisi açık olmalı. Desktop ve dar ekran, klavye/odak, uzun Türkçe, boş/hata/kısmi durumları doğrula. Tasarım şartnamesini çalışan ekran gibi raporlama.

## Doğrulama

Doküman değişiminde `node scripts/check-docs.mjs`; uygulama varsa değişen paketler için format/lint/typecheck/unit-integration/build. DB migration disposable DBde; scraping/puan için sentetik fixture; tenant negatif erişim, SSRF ve iptal/silme yarışları riskine uygun test. UIda ana akış E2E ve 390px incelemesi. Gerçek sağlayıcı evalı ayrı yetki/bütçe gerektirir. Bunlar repo değişikliği için zorunlu doğrulamadır; bunun dışındaki gereksiz testleri ekleme/çalıştırma. Çalışmayan komutu uydurma, eksik scripti geçti sayma.

## Oturum kapanışı

MEMORY güncel durumu + kronolojik log: milestone, exact files, tamam/yarım işler, komut ve exit sonuçları, DoD, bilinen sorun/borç/veri riski, açık karar/engel/varsayım, sıradaki somut iş ve rollback. Eski logları silme. Uygulama yoksa söyle. Notable ürün/operasyon değişimini CHANGELOG'a yaz; oturum günlüğü yapma. Gerçek ölçüm olmadan başarı/kârlılık/öğrenildi iddiası yok. Deployment/push ancak gerçekten yapılıp doğrulanırsa raporlanır.

Aktif işin kabul ölçütleri karşılanıp dalda doğrulandıysa [devir kaydını](docs/operations/agent-handoff.md) aynı PR'da sonraki küçük işe ilerlet. Yarım işte aktif kimliği koru, kalanları MEMORY ve PR'a yaz. PR'da yapılan işin kimliğini, kontrolleri ve inceleyenin bakacağı dosyaları belirt.

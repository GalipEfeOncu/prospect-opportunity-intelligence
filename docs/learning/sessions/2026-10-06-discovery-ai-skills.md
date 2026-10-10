# 2026-10-06 — Firma keşfi, Apify, AI ve skill seçimi

> 2026-10-07 güncellemesi: aşağıdaki model karşılaştırması tarihsel kayıttır. Gemini kullanıcı tercihiyle kaldırıldı; güncel karar [ADR0020](../../architecture/adr/0020-ai-policy-no-gemini.md).

- Aşama: M0 sonrası açıklama/araştırma; M1 sentetik demo sırada.
- Durum: resmi kaynaklar okundu; aşağıdaki seçenekler uygulamaya alınmadı. ADR0014/0005/0006 değişmedi. Canlı tarama, model çağrısı ve skill kurulumu yapılmadı.

## Ne öğrendik?

Firma keşfi, bulunan firmanın sitesini inceleme ve hizmete uygunluğu değerlendirme üç ayrı iştir. Tüm şirketlerin eksiksiz/güncel listesini bu kaynaklarla garanti edemeyiz. Arama motoru web izi olan adayları bulur; websitesiz firmalar için ayrıca uygun lisanslı dizin gerekir. Domain bulunamaması sitenin olmadığı kanıtı değildir.

Apify, Actor denen veri toplama programlarını çalıştıran platformdur; tek ve eksiksiz firma veri tabanı değildir. Crawlee, Apify tarafından geliştirilen açık kaynak crawler kütüphanesidir; ücretli platform kullanımıyla aynı şey değildir.

## Mevcut yaklaşım ve öneriler

Brave ilk keşif adayı kalır, storage/display/export hakkı netleşmeden açılmaz. Apify belirli izinli kaynağın adaptörü veya crawler barındırma alternatifi olarak değerlendirilebilir; Google Maps Actor varlığı yeniden dağıtım hakkını kanıtlamaz. Firma adayı başına maliyet ile doğrulanmış fırsat başına maliyet farklıdır.

Hız/maliyet: sektör/bölge sınırı; normalleştirme ve tekrarı eleme (şubeleri yanlış birleştirme); ucuz ön filtre; firma başına ilgili birkaç sayfa; HTTP-first; basit bulguda kod, belirsiz dilde AI; yalnız seçilen firmaya taslak; izinli retention içinde güncel sonucu tekrar kullanma; tenant izolasyonu; sınırlı paralellik, retry ve global bütçe. Yeni cache süresi veya cross-tenant paylaşım kararı alınmadı. Mevcut kota belgesi geçerlidir.

AI başlangıç önerisi mevcut GPT-6 Luna adayıyla uyumlu: dar kapsamlı çıkarma ve kanıtlı taslak; puan kurallarda. Gemini 3.5 Flash-Lite karşılaştırma adayı. Hesap erişimi, Türkçe kalite ve gecikme ölçülmedi. API doğrudan sağlayıcıdan; M1 fixture aşamasında anahtar gerekmiyor. Model kimliği/erişim/ücret gerçek entegrasyon anında tekrar doğrulanır.

## Skill düzeni — henüz uygulanmayan öneri

- UI/UX: mevcut impeccable; React/Next performansı: mevcut vercel-react-best-practices. Aynı işte birbiriyle yarışan çok sayıda tasarım skill'i açma.
- PostgreSQL/SQL/RLS: supabase/agent-skills içindeki supabase-postgres-best-practices kuruluma aday. Resmi SKILL.md okundu; referansların tümü/çalıştırılabilir içerik henüz kurulum denetiminden geçmedi.
- AI: mevcut openai-docs ve proje eval/kanıt kuralları.
- Apify Actor gerçekten geliştirilecekse resmi apify-actor-development kapsamı uygun; mevcut Crawlee-only işine zorla uygulanmaz.
- Puanlama, tenant testleri, SSRF ve öğretme/ADR akışı: projeye özgü küçük rehberler; üçüncü taraf bir skill'in ürün kurallarını bilmesi beklenmez.

AGENTS iş→skill eşlemesi + repo .agents/skills içinde gözden geçirilmiş sürüm + ilgili dosyada uygulama + test/CI kanıtı önerilir. Skill talimattır; teknik bir zorunluluk/güvenlik duvarı değildir. Kaynak commit/lisans/referans ve scriptler incelenmeli; güncelleme PR ile gelmeli. Kullanıcı/repo yetkileri skill'den önce gelir; maliyet ve deployment yetkisi genişlemez. Kurulum komutu örneği (çalıştırılmadı): `npx skills add https://github.com/supabase/agent-skills --skill supabase-postgres-best-practices`; gerçek kurulumda CLI sürümü ve kaynak commitini ayrıca sabitle/değerlendir.

## 2026-10-06 tarihli kaynak kontrolü

- [Brave](https://brave.com/search/api/): sağlayıcı sayfası Search için $5/1.000 istek; saklama hakkı açıkça tanıyan plan gerekiyor. İstek sayısı firma sayısı değildir; üçüncü taraf web içeriğine hak vermez.
- [Apify fiyat](https://apify.com/pricing): Free $5/ay platform kullanımı; Starter $19/ay + kullanım. Bunlar sağlayıcı fiyatları, ürün toplam maliyeti değil.
- [Maps Actor](https://apify.com/compass/crawler-google-places): sağlayıcı başlığı $1,50/1.000 yerden başlayan fiyat diyor; plan/ek alan/işlem maliyetleriyle gerçek tüketim ölçülmedi. Kişisel iletişim zenginleştirme MVP kapsamı dışında.
- [Google Maps koşulları](https://cloud.google.com/maps-platform/terms) 3.2.3 dış kullanım için scraping/saklama kısıtları; [Places politikası](https://developers.google.com/maps/documentation/places/web-service/policies) izinli istisnalar dışında ön toplama/saklama kısıtları. Bunlar üretim için sınırsız firma deposu lisansı kabul edilmez; kaynak bazında kullanım değerlendirmesi açık.
- [Crawlee](https://crawlee.dev/): Apify tarafından geliştirilen ücretsiz açık kaynak kütüphane.
- [GPT-6 Luna](https://developers.openai.com/api/docs/models/gpt-6-luna): standart kısa bağlam, 1M input $0,10 / output $0,50; bu sadece model token ücretidir, toplam firma maliyeti değil. [API başlangıcı](https://developers.openai.com/api/docs/quickstart): dashboarddan API key; sunucu ortamında tutulur.
- [Gemini 3.5 Flash-Lite](https://ai.google.dev/gemini-api/docs/models/gemini-3.5-flash-lite): düşük gecikme/yüksek hacim sağlayıcı tanımı; bu projede kalite testi yok.
- [Vercel skill](https://www.skills.sh/vercel-labs/agent-skills/vercel-react-best-practices): dizin yaklaşık 772,6K kurulum; GitHub API 31.988 yıldız. Yerel SKILL.md de okundu.
- [Supabase skill](https://www.skills.sh/supabase/agent-skills/supabase-postgres-best-practices): dizin yaklaşık 432,4K kurulum; GitHub API 2.704 yıldız; [resmi dosya](https://github.com/supabase/agent-skills/blob/main/skills/supabase-postgres-best-practices/SKILL.md) SQL/RLS kapsamı okundu. Popülerlik güvenlik/uyumluluk garantisi değildir.
- [Apify resmi skill](https://github.com/apify/agent-skills/blob/main/skills/apify-actor-development/SKILL.md): Actor geliştirme kapsamı okundu; repo 2.406 yıldız. Tekil skills.sh sayfası iki kez alınamadı; kurulum sayısı doğrulanmadı, otomatik kurulum önerilmiyor.
- [Codex skill belgeleri](https://learn.chatgpt.com/docs/build-skills): repo .agents/skills keşfi, açık/örtük çağrı, odaklı talimat önerisi.

## Nasıl kontrol edildi ve sırada ne var?

Resmi web sayfaları ve GitHub repo metadata okundu; bu bir canlı kaynak/AI benchmarkı değildir. Belgeler için `node scripts/check-docs.mjs` ve `git diff --check` çalıştırılır. Canlı deneme zamanı aynı hedef sektör/bölgede benzersiz doğru aday, çalışan doğru domain, kanıt kalitesi, gecikme ve kullanılabilir sonuç başına toplam maliyet ölçülmeli; önce kaynak hakkı ve harcama kapsamı netleşir.

M1i kapatmak için çalışan sentetik akış, test/build ve 390px ekran kanıtı hâlâ gerekir. Skill seçimi bu ürün kanıtının yerine geçmez.

# Teknoloji ve ödeme araştırması — 2026-10-05

> 2026-10-07 güncellemesi: aşağıdaki model karşılaştırması tarihsel kayıttır. Gemini kullanıcı tercihiyle kaldırıldı; güncel karar [ADR0020](../architecture/adr/0020-ai-policy-no-gemini.md).

Kaynak türü: resmi dokümantasyon/sağlayıcı beyanı. Erişim tarihi 2026-10-05. Hiçbir fiyat, hesap kabulü, Türkiye kapsaması veya kalite ölçülmüş proje sonucu değildir. ADRler geliştirme tercihidir; canlı aktivasyon koşulları ayrıdır.

## Web / veri / işler

- [Next.js kurulum](https://nextjs.org/docs/app/getting-started/installation): App Router/TypeScript yolu. Seçim gerekçemiz UI ve ince APIyi aynı dilde tutmak; “her projede en iyi” iddiası değil. Vite daha küçük SPA için alternatif.
- [Supabase RLS](https://supabase.com/docs/guides/database/postgres/row-level-security): Postgres satır yetkileri. Auth ile birlikte daha az entegrasyon; Neon + ayrı auth alternatifi. Worker bypass ve yanlış policy için test gerekir.
- [Trigger.dev tasks](https://trigger.dev/docs/tasks/overview): görev modeli. Uzun analiz için seçildi; Redis işletmek başlangıçta gereksiz. DB outbox ve idempotency yine bizim sorumluluğumuz.
- [Crawlee](https://crawlee.dev/js/docs/quick-start): HTTP/browser crawler seçenekleri. Önce HTTP; güvenli bağlantı/robots/terms otomatik çözülmüş sayılmaz.
- [Vercel Hobby](https://vercel.com/docs/plans/hobby): kişisel/ticari olmayan kullanım kısıtı var. Bu yüzden ticari pilot bütçesini ücretsiz hosting varsayımıyla kurmuyoruz. Host hesabı/proje açılmadı.

- [shadcn/ui](https://ui.shadcn.com/docs) bileşen kaynak kodunu özelleştirme yaklaşımı; [Tailwind/Next rehberi](https://tailwindcss.com/docs/installation/framework-guides/nextjs) stil entegrasyonu için incelendi. Bunlar hazır genel dashboard tasarımını kullanma kararı değildir.
- [Vitest](https://vitest.dev/guide/) ve [Playwright](https://playwright.dev/docs/intro): sırasıyla kural/fixture ve browser akışı test araçları olarak seçildi; kurulum/uyumluluk M1de doğrulanacak.

## AI seçimi

- [OpenAI güncel model rehberi](https://developers.openai.com/api/docs/guides/latest-model) ve [GPT-6 Luna](https://developers.openai.com/api/docs/models/gpt-6-luna): odaklı yüksek hacim işleri için güncel ekonomik aday; structured outputs destekleniyor. Başlangıç standard text fiyatı 1M token başına $0.10 input / $0.50 output; bölgesel işlem gibi ek koşullar var. Proje hesabı erişimi ve Türkçe başarımı doğrulanmadı.
- [Structured outputs](https://developers.openai.com/api/docs/guides/structured-outputs): şema uyumu içeriğin doğruluğunu garanti etmez. Kanıt doğrulama bu yüzden ayrı katman.
- [OpenAI veri kontrolleri](https://developers.openai.com/api/docs/guides/your-data): store:false bütün saklamayı ortadan kaldırmaz; abuse monitoring ve hesap/endpoint istisnaları değerlendirilir. Üretim veri aktarımı ayrıca incelenecek.
- [Gemini 3.5 Flash-Lite](https://ai.google.dev/gemini-api/docs/models/gemini-3.5-flash-lite): düşük gecikmeli yapılandırılmış çıkarma için karşılaştırma adayı. Fiyat/veri koşulları benchmark öncesi kontrol edilecek. [2.5 Flash sayfası](https://ai.google.dev/gemini-api/docs/models/gemini-2.5-flash) yeni proje erişimini sınırladığından eski model varsayımı korunmadı.
- [GPT-5.4 mini](https://developers.openai.com/api/docs/models/gpt-5.4-mini) alternatif olarak incelendi; ilk varsayılan seçilmedi. Büyük modele otomatik yükseltme yerine kaliteyi aynı veriyle ölçeriz. “En iyi AI” henüz bilinmiyor.

## Aday keşfi

- [Brave fiyat](https://api-dashboard.search.brave.com/app/plans): Search $5/1.000 istek ve aylık kredi beyanı. Ücretsiz kredi maliyet modelinden düşülmez; rights veya kapasite garantisi sayılmaz.
- [Brave API FAQ](https://brave.com/search/api/): API sonucunun kısmen/tamamen saklanması için açık storage-rights planı gerektiği, üçüncü taraf sayfaya hak vermediği yazıyor. Bu nedenle yalnız “URL saklarım” diyerek sözleşme engeli aşılmaz. Discovery adayı seçildi, canlı kaynak onaylanmadı.
- [Google Maps güncel şartlar](https://cloud.google.com/maps-platform/terms): scraping/export/cache kısıtları nedeniyle kalıcı firma havuzu kaynağı olarak seçilmedi. Önceki araştırmadaki 2018 şart linki güncel karar kaynağı değildir.

## Ödeme

- [Lemon Squeezy ülkeler](https://docs.lemonsqueezy.com/help/getting-started/supported-countries): Türkiye banka payout listesinde. Bu tek başına bireysel satıcı/ürün kabulünü kanıtlamaz.
- [Mağaza aktivasyonu](https://docs.lemonsqueezy.com/help/getting-started/activate-your-store) ve [MoR rolü](https://docs.lemonsqueezy.com/help/payments/merchant-of-record): onboarding ve satış rolü nedeniyle SaaS için ilk başvuru adayı; hesap açılmadı/kabul alınmadı. Kişisel gelir/vergi yükümlülüğü için ayrı değerlendirme gerekir.
- [Paddle doğrulama](https://www.paddle.com/help/start/account-verification/what-is-account-verification): individuals/sole traders için business-verification aşamasının gerekmediğini belirtiyor; diğer doğrulama/ürün/payout kontrolleri kalkmaz. Alternatif aday.
- [iyzico yardım](https://www.iyzico.com/destek/yardim-merkezi): şirket olmadan Link; Sanal POS/Pazaryeri için şirket şartı belirtiliyor. Link özelliğinin bu SaaS ve otomatik abonelik için uygunluğu ayrıca doğrulanmalı.
- GİB'in [2025 rehberi](https://www.gib.gov.tr/sites/default/files/fileadmin/beyannamerehberi/2025/2025_sosyal_icerik.pdf) bu oturumda açılamadı; [özelge sayfası](https://gib.gov.tr/mevzuat/kanun/433/ozelge/38897) kullanılabilir gövde vermedi. Arama özeti vergi görüşü olarak kullanılmadı. Bu faaliyet için istisna/şirket zorunluluğu sonucu çıkarılmadı; D-05 açık.

## Doğrulama sınırı

Yerel `node --version`: v24.21.0. Registry `npm view pnpm@12.9.1 version`: 12.9.1. Son sürüm/sağlık iddiası değil, sabitlenecek mevcut araçların kontrolü. UI bağımlılık sürümleri uygulama sırasında doğrulanacak; bu oturum paket yığını kurulmadı.

# Prospect

**Hizmetine uygun firmaları bul, gerekçeyi incele, kişisel teklif taslağını hazırla.**

Türkiye'deki küçük ajanslar ve bağımsız B2B hizmet satıcıları için kanıta dayalı fırsat araştırması. Uygunluk puanı satın alma olasılığı değildir. Çalışma adı; marka/domain uygunluğu doğrulanmadı.

## Şu an

M0 ürün ve mühendislik temeli düzenlendi. **Çalışan uygulama, gerçek veri kümesi, müşteri veya ölçülmüş başarı henüz yok.** M1 sıradaki aşama: sentetik verilerle çalışan ilk akış; [somut iş sırası](docs/product/implementation-backlog.md). Canlı tarama, ödeme ve yayın ayrı kapılardır. Bu repo ticari sonuçtan bağımsız olarak öğrenme, okul/yarışma sunumu ve CV için geliştirilebilir.

## Ürün biçimi ve kaynak kodu

Tarayıcıda kullanılan, masaüstü ve mobil ekrana uyarlanan bir **web uygulaması (SaaS)** planlıyoruz. Tanıtım/fiyat sayfaları herkese açık; teklif, araştırma, kanıt ve taslak ekranları hesapla giriş yapılan uygulamada olacak. İlk aşamada native telefon/masaüstü uygulaması yok. Henüz çalışan site yok.

Kaynak deposu **private** tutulur; ürünün ileride herkese açık satılması buna engel değildir. Tarayıcıya gönderilen arayüz kodu kullanıcı tarafından incelenebilir; API anahtarları ve yetki/kota kontrolleri sunucuda kalır. CV için ayrıca seçilmiş çıktılar içeren public tanıtım deposu düşünülebilir; henüz oluşturulmadı. [GitHub çalışma düzeni](docs/operations/github-workflow.md) ve [karar kaydı](docs/architecture/adr/0019-github-private-source-ci.md).

## Ücretsiz sunum ve ticari sürüm

Aynı ürünün iki çalışma profili tasarlandı: bilgisayarda API/abonelik gerektirmeyen sentetik demo ve ileride gerçek sağlayıcılarla ticari kullanım. Demo ilk kurulumdan sonra internetsiz çalışmalı; puan/DB/UI gerçek, firma verileri örnek ve taslaklar şablondur. Gemini kullanılmayacak. [Profil tasarımı](docs/architecture/execution-profiles.md), [ders ve bitirme kapsamı](docs/academic/course-and-capstone.md). Bunlar henüz çalışan özellikler değil.

## Başlangıç

1. [MEMORY](MEMORY.md): son durum ve sıradaki iş.
2. [AGENTS](AGENTS.md): agent çalışma ve sade anlatım kuralları.
3. [Kısa proje rehberi](docs/START-HERE.md): ne yapıyoruz, neden, hangi sırayla?
4. [Ürün kapsamı](docs/product/mvp.md) ve [aşamalar](docs/product/roadmap.md).
5. [Mimari](docs/architecture/system-design.md), [ADR dizini](docs/architecture/adr/README.md).
6. [UI/UX planı](docs/design/experience-spec.md), [öğrenme yolu](docs/learning/README.md), [akademik dosya](docs/academic/README.md).

## İki kullanım

- **İlk sürüm:** Teklif tanımla → pazar seç → sınırlı firma keşfi → kanıtları incele → uygunluğa göre sırala → seçilenlere mail taslağı.
- **Sonraki sürüm:** Belirli pazardaki gözlemleri karşılaştır → sunabildiğin hizmetler için görünür fırsatları raporla. Pazarın tamamı veya satış tahmini olarak sunma.

İlk desteklenen aile: randevuyla çalışan işletmeler için çevrim içi talep toplama / WhatsApp'a yönlendirme. Bu bir başlangıç mühendislik seçimi; ticari kazanan olduğu doğrulanmadı. Hatırlatma, CRM ve içerideki personel iş yükü dışarıdan varsayılmaz.

## Belge haritası

- `docs/product`: ürün, puanlama, keşif/taslak akışları, kabul koşulları.
- `docs/architecture/adr`: neden bu teknoloji ve alternatifleri neden seçmedik?
- `docs/design`: ekran yapısı, gezinme, erişilebilirlik, hata/boş durumlar.
- `docs/research` ve `docs/data-sources`: tarihli araştırma, kaynak hakları, bilinmeyenler.
- `docs/commercial`: deneme/kota ve şirket kurulmadan önce ödeme seçenekleri.
- `docs/api`, `docs/database`, `docs/security`, `docs/operations`: teknik sınırlar.
- `docs/testing`, `docs/academic`: deney, doğrulama, sunum ve AI katkı kaydı.
- `docs/learning`: basit teknik açıklamalar ve her iş sonrası öğrenme notları.
- `agent-prompts`: aşamaya göre görevler; tek dev prompt yerine küçük, doğrulanabilir işler.

## Çalıştırma durumu

Node ve pnpm sürümleri kökte sabitlenir. Workspace henüz uygulama içermez; `dev`, `build`, `test` varmış gibi davranma. Belge denetimi: `node scripts/check-docs.mjs`. Uygulama komutları M1'de gerçek davranışlarıyla eklenecek.

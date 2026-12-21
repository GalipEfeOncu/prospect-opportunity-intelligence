# Changelog

Notable repository and product changes, newest first. Keep entries factual and user-visible; use `MEMORY.md` for session detail.

## 2026-12-21 — M1 B6.2 taslak düzenleme ve çıktı

- Yerel taslakta konu, kapanış ve kanıt cümlelerinin seçimi düzenlenebilir. Sürüm çakışmasında ekrandaki seçimler korunur.
- Hazır taslak panoya kopyalanabilir. Aynı araştırmanın seçili hazır taslakları yalnız izinli alanlarla, hücre formüllerine karşı korunan CSV olarak indirilir. [ADR 0032](docs/architecture/adr/0032-versioned-draft-edit-and-export.md)

## 2026-12-20 — M1 B6.1 kanıta bağlı taslak

- Aday panelinden tek yerel şablon taslağı hazırlanır ve önizlenir. Her cümle kayıtlı bir gözleme veya araştırmanın sabit teklif sürümüne bağlıdır. Taslak gönderilmez.
- İstemci metin gönderemez. Metin veri tabanında kayıtlı gözlemden üretilir, uydurma veya eski dayanak reddedilir. Dayanağın süresi sonradan dolarsa taslak **İnceleme gerekli** olarak açılır. [ADR 0031](docs/architecture/adr/0031-evidence-grounded-template-drafts.md)
- Dört tam uzunlukta gözlem alıntısı şablona sığar. Veri tabanı sonraki taslak ve dayanak yazmalarında da metin bütünlüğünü korur.

## 2026-12-16 — GitHub depo düzeni

- Ana sayfaya yerel demo, mimari ve doğrulama bağlantıları eklendi. Hata ve öneriler için Issue şablonları, güvenlik için özel bildirim yolu tanımlandı. [ADR 0030](docs/architecture/adr/0030-public-source-and-main-rules.md)

## 2026-12-15 — Ekip devri

- Kök yönergeler yeni ajanı kabul ölçütleri ve kısa okuma listesi bulunan [aktif işe](docs/operations/agent-handoff.md) yönlendirir.
- Ekip katkıları küçük çalışma dalları, taslak PR ve birleştirme öncesi insan incelemesiyle ilerler. [GitHub çalışma düzeni](docs/operations/github-workflow.md)

## 2026-12-11 — M1 B5 örnek araştırma, puan ve kanıt

- Yerel işleyici sıradaki sentetik araştırmayı tamamlar, değerlendirme ve kaynak gözlemlerini saklar ve kullanılan analiz hakkını kesinleştirir.
- Sonuç ekranında uygunluk, ayrı kanıt kapsamı ve belirli gözleme giden puan katkıları bulunur. Kısmi, boş, erişilemeyen ve iptal edilen durumlar görünür.

## 2026-12-11 — M1 B4 teklif ve araştırma ekranları

- Türkçe çalışma alanında teklif oluşturma ve sürümleme, üç adımlı araştırma formu ve ayrı Ayarlar ekranı açıldı. Tema seçimi saklanır.
- Araştırma formu gerçek yerel iş ve kota kaydı oluşturur. Tarayıcı kontrolleri ayrı geçici veri tabanlarında çalışır.
- Prospect UI becerisi depoya eklendi. Araştırma geçmişi kullanılan teklif sürümünü, pazarı, kayıt tarihini ve durumu taranabilir satırlarda gösterir.

## 2026-12-11 — M1 B3 araştırma kabulü ve çalışma alanı ayrımı

- Yerel Supabase iki sentetik hesabı ayrı çalışma alanlarına bağlar. Yeni araştırmanın iç iş kaydı ve analiz hakkı rezervasyonu tek veri tabanı işlemiyle yazılır.
- `pnpm test:db` migration tekrarını, çapraz hesap erişimini, eşzamanlı tekrarı, kota yarışını ve yazma hatasında geri almayı geçici Supabase üzerinde sınar.

## 2026-12-11 — M1 B2 uygunluk kuralları

- Domain paketi sürümlü teklif, kaynak izli gözlem, ayrı kanıt kapsamı ve beş kurallı ilk uygunluk puanını hesaplar.
- Sentetik testler eski, çelişkili ve yetersiz kanıtı, yinelenen sinyalleri ve eşdeğer çözüm nedeniyle elemeyi kapsar. Kontroller GitHub Actions'a eklendi.

## 2026-12-11 — M1 B1 yerel web temeli

- Next.js ekranı yerel Supabase ile sentetik çalışma alanına giriş, yetkili okuma ve çıkış sağlar.
- Sabit sürümlü kurulum, SQL migration ve masaüstü ile 390 piksel giriş testleri eklendi. GitHub Actions belge ve web kontrollerini çalıştırır.

## 2026-12-11 — Tek geliştiricili GitHub akışı

- Doğrulanan rutin değişiklikler küçük commit'lerle doğrudan `main`e gönderilir. İnceleme gerektiğinde çalışma dalı ve PR kullanılabilir. Belge kontrolleri `main` push'unda çalışır. Karar ADR 0023'te kayıtlıdır.

## 2026-12-10 — Mimari tasarım belgeleri ve ADR denetimi

- Firma araştırması için kullanım senaryosu, üç sürümlü UML görünümü ve gereksinimden teste izlenebilirlik dizini eklendi.
- UML kaynak ve önizleme biçimi ADR 0022'de kaydedildi. ADR dosyası denetimi Windows yol ayırıcılarıyla çalışır.

## 2026-10-07 — Ücretsiz demo ve AI politikası

- Gemini entegrasyon/karşılaştırma/fallback kapsamından çıkarıldı; AI değerlendirmesi kurallar-only temel yöntemle karşılaştırılacak.
- Yerel, kurulum sonrası internetsiz ve sağlayıcı kullanım ücreti gerektirmeyen demo kabulü tanımlandı; ticari sürümle domain/API/SQL ortak.
- Eski AI/ortam kararları ADR0020/0021 ile supersede edildi; akademik mimari dersi ve bitirme teslim kapsamları ayrıldı.
- Uygulama veya canlı sağlayıcı devreye alınmadı.

## 2026-10-05 — GitHub hazırlığı

- Private kaynak deposu kararı, GitHub Actions belge kontrolü ve PR şablonu eklendi.
- Actions sürümleri commit SHA ile sabitlendi; aylık Dependabot güncelleme önerisi yapılandırıldı.
- Web uygulaması ile kaynak kodu görünürlüğünün farklı olduğu belgelendi.

## 2026-10-05 — Ürün ve öğrenme yönü

- Teklif→keşif→kanıtlı uygunluk→kişiselleştirilmiş taslak ilk sürüm; pazar karşılaştırması sonraki aşama.
- Sentetik öğrenme demosu ile ticari yayın kapıları ayrıldı, tek hizmet ailesi seçildi.
- ADR/API/veri/kaynak/AI/kota/ödeme/UI sözleşmeleri birlikte güncellendi.
- Sade agent açıklaması, öğrenme, akademik deney/sunum ve AI katkı düzeni eklendi.
- Uygulama, canlı veri veya ödeme devreye alınmadı.

## 2026-10-05 — Research starter created

- Reframed Prospect around evidence-backed service-fit opportunities for Turkish B2B freelancers and small agencies.
- Added market/stack research, proposed architecture ADRs, validation gates, privacy/security and operating standards.
- No application behavior is implemented; product thesis remains unvalidated.

# Tehdit modeli ve kapılar

B3, yerel Auth kimliğiyle iki çalışma alanının ayrımını, doğrudan yazma engelini ve atomik araştırma kabulünü doğrular. İlerideki kaynak, iş yürütme, taslak ve silme kontrolleri aşağıdaki tasarım gereksinimlerini izler. [Veri modeli](../database/data-model.md)

## Saldırı yüzeyleri

- **SSRF/DNS rebinding:** sadece http/https, tercihen 80/443; userinfo/IP literal/localhost/private/link-local/reserved ve IPv4-mapped IPv6 denetimi. DNS sonucunu kontrol edip başka adrese bağlanma (TOCTOU) yasak; doğrulanan IPye bağlanan transport ve egress kısıtı. Her redirect ve browser subrequest aynı sınıra tabi. TLS doğrulamasını kapatma yok. M1 fixture hostuna izin yalnız ayrı local test transportunda.
- **Kaynak HTML/prompt injection:** içerik talimat değil veri; script çalıştırma yok. Modelin tools erişimi kapalı; sayfa metni secret/komut sağlayamaz. URL/draft HTML escape, markdown/link sanitization, CSP uygulamada kontrol edilir.
- **Hatalı çıkarım:** not_detected ≠ absence; schema+span yetmez, anlam desteği etiketi ve held-out insan evalı gerekir. Bütçe/iç operasyon/kazanç iddiası uydurulmaz.
- **Tenant sızıntısı:** session + membership + RLS/composite FK + worker scope; dış IDlerle doğrudan obje erişimi, exports/drafts/deletion dahil negatif test.
- **Maliyet saldırısı:** sunucu quota reservation, byte/time/depth/token tavanı, genel/tenant rate limit; trial hesap çoğaltmaya karşı email doğrulama ve limitli davetli pilot. SDK retries dahil sayılır.
- **Tekrar/yarış:** outbox/idempotency/lease fencing; quota transaction; webhook duplicate/order guard. Silme/iptal sonrası late worker write engeli.
- **İçerik/CSV:** gönderimsiz draft; export formula injection koruması. Kullanıcı notlarında uzunluk ve kişisel veri minimizasyonu.
- **Secrets/log:** local ignored env; minimum yetki; maskelenmiş telemetry; client bundlea key yok. Provider response raw loglanmaz.

## Zorunlu saldırı örnekleri

Redirect→metadata IP, DNS değişimi, IPv6 private, devasa/gzip HTML, yavaş cevap, robots denial, bot page, kötü niyetli prompt, başka tenant IDsi, çift submit, worker crash, cancel/delete sırasında callback, aynı/geç webhook. Bu örnekler sentetik/deterministik; yetkisiz hedefe güvenlik taraması yapılmaz.

High severity açıkken canlı pilot açılmaz. Müşteri verisi olmayan lokal geliştirme yalnız ilgili riski tetiklemeyen fixture adaptörleriyle sürebilir.

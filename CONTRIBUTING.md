# Katkı rehberi

Başlangıç: [AGENTS](AGENTS.md), [MEMORY](MEMORY.md), [yol haritası](docs/product/roadmap.md). Ana açıklama dili Türkçe, kod/API identifiers İngilizce. Kullanıcıya jargon öğretilecek kadar açıklanır; ürün UIına mühendislik notları taşınmaz.

Bir değişim tek kullanıcı sonucu taşır. Önce ilgili contract/ADR, sonra implementasyon, ardından riskle orantılı doğrulama ve kısa öğrenme notu. Kabul edilmiş kararda superseding ADR gerekir. Lisans/secret/kişisel veri kontrolü olmadan fixture veya yeni dependency ekleme.

PRde problem, yeni davranış, exact checks, kalan sınır. Geçmeyen/çalıştırılmayan açıkça ayrılır. Agent tarafından üretilen katkı ve insan incelemesi akademik kayıtta dürüst tutulur. Bağımsız reviewer yoksa varmış gibi yazma.

Şu anda yalnız docs workspace var. Kontrol: `node scripts/check-docs.mjs`. M1de gerçek install/dev/test/build komutları doğrulanarak eklenir. Lockfile ve runtime birlikte korunur.

GitHub iş sırası, dal/PR ve CI sınırları: [GitHub çalışma düzeni](docs/operations/github-workflow.md).

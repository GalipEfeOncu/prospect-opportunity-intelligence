# Katkı rehberi

Başlangıç: [AGENTS](AGENTS.md), [MEMORY](MEMORY.md), [yol haritası](docs/product/roadmap.md). Ana açıklama dili Türkçe, kod/API identifiers İngilizce. Kullanıcıya jargon öğretilecek kadar açıklanır; ürün UIına mühendislik notları taşınmaz.

Bir değişim tek kullanıcı sonucu taşır. Önce ilgili contract/ADR, sonra implementasyon, ardından riskle orantılı doğrulama ve kısa öğrenme notu. Kabul edilmiş kararda superseding ADR gerekir. Lisans/secret/kişisel veri kontrolü olmadan fixture veya yeni dependency ekleme.

Commit ve öğrenme kaydında problem, değişiklik, çalıştırılan kontroller ve kalan sınır belirtilir. PR kullanılıyorsa bu bilgiler açıklamasına da girer. Geçmeyen ve çalıştırılmayan kontroller ayrı belirtilir. Akademik katkı kaydı agent katkısını ve yapılan insan incelemesini gösterir.

Şu anda yalnız docs workspace var. Kontrol: `node scripts/check-docs.mjs`. M1de gerçek install/dev/test/build komutları doğrulanarak eklenir. Lockfile ve runtime birlikte korunur.

GitHub iş sırası, dal/PR ve CI sınırları: [GitHub çalışma düzeni](docs/operations/github-workflow.md).

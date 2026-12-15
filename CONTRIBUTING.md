# Katkı rehberi

Yeni katkıcı [başlangıç rehberinden](docs/START-HERE.md) ve [aktif işten](docs/operations/agent-handoff.md) başlar. [AGENTS](AGENTS.md) ajan yönergelerini, [MEMORY](MEMORY.md) oturum geçmişini taşır. Açıklama dili Türkçe, kod ve API tanımlayıcıları İngilizcedir.

Bir değişim tek kullanıcı sonucu taşır. Önce ilgili contract/ADR, sonra implementasyon, ardından riskle orantılı doğrulama ve kısa öğrenme notu. Kabul edilmiş kararda superseding ADR gerekir. Lisans/secret/kişisel veri kontrolü olmadan fixture veya yeni dependency ekleme.

Commit, taslak PR ve öğrenme kaydına işin sonucu ve doğrulama kanıtı girer. Geçmeyen ve çalıştırılmayan kontroller ayrı belirtilir. Akademik katkı kaydı ajan katkısını ve yapılan insan incelemesini gösterir.

Belge kontrolü için `node scripts/check-docs.mjs` çalıştır. Yerel uygulama kurulumu [README'de](README.md), kapsamına göre uygulama kontrolleri [test stratejisinde](docs/testing/strategy.md). Lockfile ve runtime sürümlerini birlikte koru.

GitHub iş sırası, dal/PR ve CI sınırları: [GitHub çalışma düzeni](docs/operations/github-workflow.md).

# Teknik borç ve bilinçli ertelemeler

Henüz uygulama kodu borcu yok. Aşağıdaki kayıtlar görünür erteleme/eksik kanıttır. Her kayıt sahibi proje yürütücüsü; 2026-10-05 ürün düzenlemesiyle güncellendi.

- **D1 / high / open:** bağımsız etiketli Türkçe gerçek eval kümesi yok. Etki: doğruluk/genelleme bilinmiyor. Introduced-by: araştırma başlangıcı. Paydown: M2 model/kalite kararı öncesi.
- **D2 / high / open:** canlı kaynak saklama/gösterim hakları ve veri aktarım koşulları yok. Etki: keşif/real-user açılışı engelli. Introduced-by: araştırma başlangıcı. Paydown: ilgili M2 kaynak/M3 kullanıcı aktivasyonu.
- **D3 / medium / open:** toplam operasyon maliyeti ölçülmedi. Etki: fiyat/kârlılık belirlenemez. Introduced-by: araştırma başlangıcı. Paydown: M2 bounded benchmark, M4 fiyat öncesi.
- **D4 / medium / open:** model erişimi/Türkçe kalite/host egress ve restore doğrulanmadı. Etki: seçilen stack runtime garantisi değil. Introduced-by: M0 teknoloji kararı. Paydown: M2/M3 kontrolü.
- **D5 / low / resolved:** docs-first başlangıçta uygulama derlemesi yoktu. M1 B1'de uygulama, sabit bağımlılıklar, [yerel derleme ve test kontrolleri](../../apps/web/README.md) eklendi. Owner: proje yürütücüsü. Introduced-by: docs-first başlangıç. Paydown: M1 B1.
- **D6 / medium / deferred:** hosted telemetry exporter yok. Etki: ileri dağıtık tanı sınırlı; JSON/ledger önce yeterli. Introduced-by: ADR0010. Paydown: ölçülen tanı ihtiyacı.
- **D7 / high / open:** ödeme sağlayıcı kabulü ve vergi/belge düzeni yok. Etki: tahsilat kapalı. Introduced-by: M0 ticari tasarım. Paydown: M4ten önce; prototipi engellemez.
- **D8 / medium / open:** B4'te masaüstü ve 390 piksel form akışları ve klavye doğrulandı. Sonuç, kanıt ve taslak akışlarının görsel ve erişilebilirlik incelemesi bekliyor. Etki: tam ürün akışı doğrulanmadı. Owner: proje yürütücüsü. Introduced-by: M0 tasarım şartnamesi. Paydown trigger: B5–B7 uçtan uca inceleme.

- **D9 / medium / deferred:** 2026-10-05 kontrolünde özel deponun `main` koruması API'si HTTP 403 döndürdü. Güncel sunucu koruması doğrulanmadı. Etki, sunucu zorlaması yoksa bir yazma yetkilisinin ekip incelemesini atlayabilmesidir. Owner: proje yürütücüsü. Introduced-by: ADR0019 GitHub kurulumu. Paydown trigger: depo sahibinin ilk ekip katkısından önce mevcut plan ve koruma ayarlarını değerlendirmesi veya M3. Bugünkü ekip süreci ayrı dal, taslak PR, CI ve insan incelemesi kullanır. [ADR 0029](../architecture/adr/0029-team-handoff-review-workflow.md)

- **D10 / medium / open:** B1'in Windows kurulum ölçüsü [kurulum rehberinde](../../apps/web/README.md) kayıtlı. Sunum bilgisayarında bütün akışın internet kapalı provası bekliyor. Etki: çevrimdışı demo kabulü henüz kanıtlanmadı. Owner: proje yürütücüsü. Introduced-by: ADR0021. Paydown trigger: M1 B7 internetsiz yeniden başlatma ve tam akış.
- **D11 / low / open:** Next.js lint paketinin kullandığı `eslint-plugin-import`, `eslint-plugin-jsx-a11y` ve `eslint-plugin-react` sürümleri ESLint 9'u destekliyor. ESLint 9.39.5 npm'de destek dışı olarak işaretli. Etki: ilerideki düzeltmeleri almak için uyumlu araç sürümü bekleniyor. Owner: proje yürütücüsü. Introduced-by: M1 B1, ADR 0024. Paydown trigger: Next lint paketinin bağımlılıkları ESLint 10'u desteklediğinde veya advisories sabit sürümü etkilediğinde lint kapsamını koruyarak yükselt.

Yeni borç severity/impact/owner/status/introduced-by/paydown-trigger olmadan bırakılamaz. Araştırma bilinmeyenini “uygulama bugı” gibi raporlama.

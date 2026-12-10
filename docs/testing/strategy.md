# Doğrulama stratejisi

Şu an uygulama yok. `node scripts/check-docs.mjs` yalnız doküman yolu/ADR/runtime/tutarlılık denetimidir. Test/benchmark sonucu yerine geçmez.

## M1 test yapısı

Vitest: saf rubric/normalization/schema ve sentetik HTML fixture. PostgreSQL/Supabase disposable integration: RLS, composite FK, idempotency, atomik quota/outbox. Playwright: ana UI yolu ve erişilebilir etkileşim; aynı araç ileride browser fallback için kullanılsa da test/üretim yetkileri ayrıdır. Bağımlılıklar M1de tam pinlenecek, henüz kurulu değil.

[UC-01 izlenebilirlik tablosu](research-traceability.md), ilgili kabul koşullarını tasarıma ve beklenen kontrollere bağlar.

## Risk temelli zorunlu vakalar

- Aynı normalized input + rubric → aynı skor; eksik/çelişkili/stale kanıt → puan artmaz; duplicate signal sayılmaz; farklı hizmet puanı karşılaştırılmaz.
- observed/not_detected/inaccessible/not_checked ayrımı; Turkish markup, bot/error page, dinamik boş HTML, malformed HTML.
- SSRF redirect/private IPv6/DNS-rebinding, byte/time/compression sınırı; browser egress kanıtlanana kadar kapalı.
- İki sentetik tenant: API/DB/worker/draft/export/delete üzerinden erişim reddi; service-role code path ayrıca.
- Çift click/request, farklı body aynı key, worker crash/retry, outbox tekrar dispatch, kota yarışları, iptal/silme sonrası geç yazma.
- Draft claim/source uyuşmazlığı ve injection; şirket adı değişip eski firma kanıtı kalması; HTML/CSV injection.
- UI: boş/dolu/kısmi/hata/kota/unsupported, keyboard/focus/390px, uzun Türkçe, seçim korunması.
- M4 webhook signature/replay/order/refund/cancel/sandbox-live ayrımı; browser dönüşüyle hak verilememesi.

## Ücretsiz demo kabulü

[Çalışma profilleri](../architecture/execution-profiles.md) test kapsamına dahildir: ilk indirmelerden sonra dış internet yokken yeniden başlatma ve E2E, dış çağrı yokluğu, demo/live config ayrımı, generation_method/provenance, güvenli yerel reset. Demo profili gerçek API anahtarı yanlışlıkla bulunsa bile kullanmaz; live profil eksik yapılandırmada fixture cevabı vermez. Bunlar henüz yazılmamış kabul testleridir.

## AI eval

[Akademik protokol](../academic/evaluation-protocol.md) tek ölçüm tanımı. Canlı benchmark ayrı bütçe/yetkiyle; normal CI fixture/mocked yanıtla. Şema başarısı doğruluk değil. Aynı test setinde prompt tuning yapılmaz; snapshot/version ve belirsizlik raporlanır.

## Sonuç kayıtları

Tam komut, tarih, ortam, exit code, kapsam ve rapor yolu. Lint/build/UI/restore/live-provider sonuçları ayrı. Doküman kontrolü geçti diye uygulama güvenli/çalışıyor denmez. Dış account/provider yoksa tamamlama iddiası yerine ilgili gate açık.

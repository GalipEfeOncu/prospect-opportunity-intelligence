# Doğrulama stratejisi

`node scripts/check-docs.mjs` doküman yolu, ADR ve sürüm tutarlılığını denetler. Çalışan akışın kontrolleri aşağıdadır.

## M1 test yapısı

- B1: `pnpm check:web` sırayla biçim, lint, TypeScript, Node birim testleri ve derlemeyi çalıştırır. [Birim testi](../../apps/web/tests/demo-config.test.ts) yalnız demo profilinin ve yerel veri bağlantısının çalışmasına izin veren ayarları denetler.
- B1 ve B4: `pnpm test:browser` masaüstü ve 390 piksel için ayrı geçici Supabase projesi açar. Gerçek yerel oturum, yetkili okuma, klavye ve odak, ayarların saklanması, teklif sürümü, teklif/araştırma hataları ve bağlantı kaybından sonra aynı isteğin tekrar gönderilmesi sınanır. Kullanılan demo verileri korunur. [Tarayıcı testi](../../apps/web/tests/demo.spec.ts)
- B2: `pnpm check:domain` biçim, lint, tip, sentetik puanlama testleri ve derlemeyi çalıştırır. [Domain testleri](../../packages/domain/tests/scoring.test.ts) teklif sürümünü, kaynak izini, kapsamı, tazeliği, eşdeğer çözümü ve eleme koşullarını güvenceye alır.
- B3: `pnpm test:db` geçici Supabase projesinde sıfırdan migration uygular ve ikinci uygulamada veriyi koruduğunu doğrular. [DB testi](../../scripts/test-database.mjs) kullanıcılara gerçek yerel Auth oturumu açar. Çapraz okuma ve yazma, eşzamanlı tekrar, farklı içerik, kota yarışı ve işlem geri alma denetlenir. Test projesi ve hacmi bitişte kaldırılır.
- B5: geçici veri tabanında çalışma alanı ayrımı, iş sahipliği yenileme, eski veya iptal edilmiş sahiplikten yayın, boş sonuç ve kota serbest bırakma sınanır. Tarayıcı testinde gerçek yerel işleyici beklenir. Puan katkısına klavyeyle gidilir, kaynak gözlemi açılır ve kısmi, boş, ulaşılamayan kaynak ve kota durumları doğrulanır.
- B6.1: `pnpm test:db` taslağın kayıtlı gözlemden ve sabit teklif sürümünden üretildiğini sınar. Dört adet 1.000 karakterlik alıntı kesilmeden saklanır. Konu ve gövde, taslak güncellemesinde ve dayanak ekleme veya silme sonrasında işleme yazılan son hâlle karşılaştırılır. Bütün taslağın dayanaklarıyla tek işlemde kaldırılabildiği sınanır. Uydurma, eski, çürüten ve başka adaya ait cümle, metin parametreli çağrı, başka çalışma alanı ve yanlış teklif sürümü reddedilir. Eşzamanlı tekrar tek taslak döndürür. `pnpm check:domain` açılış anındaki dayanak durumunu (`reviewDraft`) sınar. Tarayıcı testi taslağı açar, kanıta klavyeyle gider, yenilemede aynı kaydı bulur ve dayanak süresi dolunca **İnceleme gerekli** durumunu doğrular. Süreyi geçici veri tabanında SQL ile geriye alır.
- B6.2: geçici DB testi düzenleme sürüm yarışını, başka çalışma alanını ve güncel olmayan dayanakları sınar. Web birim testi CSV ayıracı, çift tırnak, satır sonu ve formüle dönüşebilen hücreleri denetler. Tarayıcı testi klavye erişimi, düzenleme, kaydetme çakışmasında seçimlerin korunması, pano, CSV indirmesi ve güncel olmayan çıktı reddini sınar.
- B6.3–B7: silme ve çevrimdışı kabul kendi koşullarıyla sınanır.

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

[Çalışma profilleri](../architecture/execution-profiles.md) M1 kapanış kapsamını tanımlar. B1 yerel giriş ve yalnız demo yapılandırmasını sınar. B7'de internet kapalı yeniden başlatma ve tam akış, tüm dış bağlantıların gözlemi, taslak/veri kökeni ve güvenli reset kanıtı gerekir.

## AI eval

[Akademik protokol](../academic/evaluation-protocol.md) tek ölçüm tanımı. Canlı benchmark ayrı bütçe/yetkiyle; normal CI fixture/mocked yanıtla. Şema başarısı doğruluk değil. Aynı test setinde prompt tuning yapılmaz; snapshot/version ve belirsizlik raporlanır.

## Sonuç kayıtları

Tam komut, tarih, ortam, exit code, kapsam ve rapor yolu. Lint/build/UI/restore/live-provider sonuçları ayrı. Doküman kontrolü geçti diye uygulama güvenli/çalışıyor denmez. Dış account/provider yoksa tamamlama iddiası yerine ilgili gate açık.

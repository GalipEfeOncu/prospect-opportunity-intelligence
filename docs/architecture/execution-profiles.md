# Demo ve ticari çalışma profilleri

M1 B1'de yerel Next.js ekranı, Supabase Auth ve sentetik çalışma alanı okuması uygulanmıştır. B3, ikinci örnek hesabı ve yerel araştırma kabulü için çalışma alanı, iş ve kota sınırını ekler. Demo komutları [kurulum rehberinde](../../apps/web/README.md), yerel sınır [ADR 0024'te](adr/0024-local-web-foundation.md) yer alır. Aşağıdaki tam demo ve ticari profil [ADR 0021](adr/0021-zero-provider-cost-demo.md) ile [AI politikasına](adr/0020-ai-policy-no-gemini.md) dayanır.

## Ortak kalanlar

Tek Next.js/TypeScript ürün, aynı domain puanlama/kanıt kuralları, API kaynakları, PostgreSQL şeması/migrationları, tenant yetkisi, kullanım hakkı, iptal/silme, UI ekranları. Dış kaynak bağlantıları packages/providers arayüzlerinden kurulur. Bu port-adapter yaklaşımı: port beklenen işi, adapter o işi hangi sağlayıcının yaptığını tanımlar.

## Demo: sağlayıcı kullanım ücreti sıfır hedefi

- Web: localhost Node; yerel derlenmiş varlıklar/fontlar, dış CDN yok.
- Veri/kimlik: yerel Supabase PostgreSQL/Auth, iki sentetik tenant, RLS etkin. Gerçek Google/OAuth veya dış email teslimine bağımlı giriş yok; belgelenmiş yerel test hesabı.
- Keşif: paketlenmiş kurmaca şirket senaryoları; sektör/bölge sınırlı, desteklenmeyen girdi boş/unsupported olur. Sınırsız dünyadan keşif izlenimi yok.
- Sayfa: .example URL kimliği taşıyan sentetik HTML yerel adaptörden; internet isteği yapılmaz. Gerçek parser ve kanıt doğrulama çalışır. Deney manifesti fixture zamanı/sürümünü taşır; tazelik senaryosu tekrar üretilebilir, live saate demo müdahalesi yapılmaz.
- Puan: aynı gerçek saf hesaplama; önceden yazılmış rastgele puanlar yok.
- Taslak: onaylı gözlem/teklif alanlarını kullanan şablon, düzenleme/kopyalama/export gerçek. AI/model performansı diye sunulmaz.
- Uzun işler: B5'te yerel Node işleyicisi PostgreSQL outbox'ından işi alır ve kayıtlı örnek gözlemlerden sonuç üretir. Kaynak adresleri inceleme amacıyla gösterilir. İptal, eski sahiplik ve kota uzlaştırması geçici veri tabanında sınanır. [ADR 0028](adr/0028-local-fixture-research-worker.md)
- Ödeme: yok; yerel demo hakkı/kota var. Tüketim sayacı sağlayıcıya gerçek ücret ödendi demek değildir.

Ücretsiz, mevcut bilgisayarda sağlayıcı faturası/aboneliği gerektirmeyen demodur. İlk bağımlılık/container indirmeleri online olabilir; internet kapalı sunum daha sonra doğrulanır. Herkese açık ücretsiz hosting veya ücretsiz sınırsız canlı veri/AI sözü değildir.

## Live: gerçek sağlayıcılar

Aynı portlara hakları onaylı arama/tarama, OpenAI ve Trigger.dev adaptörleri; ayrı hosted Supabase/Postgres/Auth ve uygun web hostu bağlanır. Ödeme M4ten önce açılmaz. En pahalı paket yerine kalite/güvenilirlik/bakım/maliyet ölçüsünü sağlayan seçenek seçilir. Geçişte teknik/sözleşmesel kapılar ve explicit yayın/harcama kapsamı devam eder; tek config değişimi üretime hazırlık kanıtı değildir.

## Modların karışmasını önle

Sunucu konfigürasyonu `execution_profile=demo|live`; istemcinin gönderdiği profil dikkate alınmaz. Run veri kökeni `data_origin=synthetic|live` taşır. Taslak `generation_method=template|llm|fixture` gösterir; template/fixture çıktısına model adı/başarısı atfedilmez. API ve exportta bu bilgiler korunur. Live kaynak kapalı/anahtar eksikse açık hata, gizli demo fallbacki yok. M1 ekranlarında örnek veri etiketi iş akışını bozmadan görünür.

## M1 kapanış kanıtı

1. Temiz kurulum ve yerel migration/seed; kullanılan donanım, disk ve başlangıç süresi kaydı.
2. İlk indirmeler tamamlandıktan sonra dış interneti kapatıp servisleri yeniden başlat; giriş → teklif → keşif → kanıt/puan → taslak → silme yolu tamamlanmalı.
3. Harici bağlantı gözlemi: localhost/container içi dışında deneme akışında dış çağrı yok; gerçek provider anahtarlarının olmaması akışı bozmaz.
4. Bilerek demo ortamına provider config konduğunda dış çağrı yapılamadığını doğrula; live profil eksik config ile demo sonucu üretememeli.
5. Aynı HTML/kurallar aynı puanı verir; farklı puanı etkileyen gözlem gerçekten sonucu değiştirir. İki tenant negatif testi, kota/iptal/silme ve 390px/klavye kontrolleri geçer.
6. Güvenli demo reset sonrası aynı sunum tekrarlanır. Reset production adresinde çalışmayı reddeder. B1'deki `pnpm demo:stop` veriyi korur. Reset komutu B7 kabulüne dahildir.

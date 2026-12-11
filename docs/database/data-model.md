# Veri modeli

M1 B1, PostgreSQL'de `tenant` ve `membership` tablolarını [ilk SQL migration](../../supabase/migrations/20261211000000_workspace_access.sql) ile kurar. Örnek çalışma alanları [seed dosyasından](../../supabase/seed.sql) gelir. Üyelik Auth kimliğine bağlıdır. B1'deki RLS, kullanıcının yalnız kendi üyeliğini ve bağlı çalışma alanını okumasını sağlar. Aşağıdaki diğer kayıtlar ürün tasarımıdır.

B2 [domain sözleşmesi](../../packages/domain/README.md), teklif sürümü, kanıt ve puan bileşeninin uygulama içi biçimini tanımlar. SQL'de teklif ve kanıt tabloları ile kaynak ve yetki eşlemesi henüz kurulmadı. Domain zaman girdileri epoch milisaniyesidir. PostgreSQL zaman damgalarına ve API yanıtlarına eşleme kalıcı kayıt ve endpoint kapsamına girer.

## Kayıtlar

- `tenant`, `membership`: çalışma alanı ve kimlik yetkisi.
- `offer`, `offer_version`: kullanıcı teklifi ve immutable koşulları.
- `rubric_version`: tenant verisi içermeyen sabit referans; yayınlanan kurallar immutable.
- `analysis_run`: tenant, offer/rubric version, mode, state, budgets, stop_reason, idempotency key/request hash, deletion generation.
- `discovery_candidate`: run, domain/name, source_id, query provenance (izinli alanlar), entity_match state. Tenant içinde dedupe; global firma havuzu yok.
- `page_fetch`: URL, status, observed_at, coverage, parser version; raw HTML varsayılan yok.
- `observation`: fetch/candidate, signal, status, izinli span/snippet/hash, source rights version, confidence reason, expires_at.
- `opportunity_score`, `score_component`: run/candidate/rubric, katkılar ve observation referansları, kapsam.
- `draft_job`, `draft`, `draft_claim`: seçili candidate, offer version, prompt/model version, gövde, claim→observation/offer referansları, revision, review state. Alıcı adresi yok.
- `feedback`: tenant/candidate/run, karar/neden; kişisel notlar sınırlı ve temizlenir.
- `job_outbox`, `job_attempt`: lease, attempt, enqueue key, stage, cancel ve idempotent yayın kaydı.
- `entitlement`, `usage_reservation`, `usage_ledger`: plan/dönem/hak, atomik rezervasyon, değişmez işlem kayıtları ve reconciliation. Sağlayıcı gideri ile kullanıcı hakkı farklı alanlar.
- `audit_event`, `product_event`, `deletion_job`: minimal iz ve silme koordinasyonu.
- M4: `billing_customer`, `subscription`, `billing_event` (provider event ID unique); full webhook payload default saklanmaz.

## Zorunlu bütünlük

Tenant-owned her satırda tenant_id; tüm ilişkilerde composite FK `(tenant_id,id)` veya eşdeğer DB constraint. Başka tenant observationı score/drafta bağlanamaz. RLS deny-by-default ve app scope birlikte. Worker service role kullanıyorsa repository metotları tenant/run doğrulamasını atlayamaz.

Unique: `(tenant_id,idempotency_key)` + request hash; `(run_id,normalized_domain)`; `(run_id,stage,attempt)`; ledger operation ID; provider event ID. Kota kontrolü ve reservation tek kilitli transaction; sayıp-sonra-yaz yarışına izin verme. Attempt fencing eski workerın yeni sonucu ezmesini engeller.

Silme tombstone ve generation invalidation önce, child data sonra; log/vendor/backuplar ayrı retention planında. Silme devam ederken görev veri geri getiremez. Muhasebe saklama gereği olan minimum kayıtlar M4te ayrı politika; kullanıcıya açıklanır.

## Migration

Expand → backfill → switch → contract. Tenant testleri ve disposable local DB replay zorunlu. Destructive production işlem için yedek + restore kanıtı + açık yetki. Başlangıç indexleri tenant/time, run/status ve unique kısıtları; fazlası query planıyla. Vector alan yok.

## Demo/live veri kökeni — 2026-10-07 tasarım eki

[ADR0021](../architecture/adr/0021-zero-provider-cost-demo.md) kapsamında run `execution_profile: demo|live`, `data_origin: synthetic|live` taşır; sunucu profil kaynağıdır, istemci değiştiremez. Taslak `generation_method: template|llm|fixture` ve yalnız gerçek model çağrısında model sürümü taşır. Get/list/export bu ayrımı kaybetmez. Demo için ayrı yerel DB, live için ayrı DB; sentetik kayıtlar ticari veri setine aktarılmaz. Bu alanlar henüz uygulanmadı/migrate edilmedi.

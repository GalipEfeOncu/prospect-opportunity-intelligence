# Ortam, CI ve kurtarma

Henüz deploy veya migration yok. Güncel ortam kararı [ADR0021](../architecture/adr/0021-zero-provider-cost-demo.md); [ücretsiz demo kabul koşulları](../architecture/execution-profiles.md). İlk kurulumdan sonra internetsiz yerel sunum zorunlu; ücretsiz cloud kotası sunum önkoşulu değildir.

- Yerel: sentetik fixture ve disposable Supabase/PostgreSQL; dış çağrı flagleri kapalı.
- Preview: açık yetkiyle, productiondan ayrı secret ve veri. Demo bannerı; ödeme sandboxı. Preview otomatik yayın yetkisi değildir.
- Ticari: M4 kanıtları, uygun host planı ve açık production yetkisi gerekir. Vercel Hobby ticari varsayım olarak kullanılamaz.

## CI

M1de gerçek scriptler eklenince format/lint, typecheck, unit/fixture, disposable DB integration ve tenant-negative, build, migration replay, secret/dependency taraması. UI işinde ana akış E2E + dar ekran. CI gerçek AI çağrısına bağlı değil; kontrollü canlı eval ayrı yetki/bütçe ile. Şimdiki `check:docs` uygulama testi değildir.

## Release

Kaynak/model flagleri, sınırlı quota, sağlıklı outbox/reconcile, auth/tenant/silme, SSRF/egress, veri koşulları, support/runbook, fiyat/ödeme gerekiyorsa billing sandbox kanıtı. Karşılanmayan gate yayını durdurur; sentetik geliştirme devam edebilir.

## Backup/restore

M3 öncesi DB planı, retention/PITR, encrypted off-provider export olanağı ve RPO/RTO belgelenir. İlk mühendislik hedefi RPO 24 saat, RTO 4 saat; vaat/SLA değil ve test edilmedi. Ayrı ortama restore, migration, satır bütünlüğü ve tenant negatif kontrolü; tarih/süre/checksum raporu. Backup varlığı restore başarısı değildir.

Migration additive; destructive live işlem için açık yetki+yedek. Geri dönüş önce feature flag/app sürümü; veri dönüşümü geri alınamayabilir, forward repair gerekir. Restore sonrası deletion tombstoneları yeniden uygulanmadan servisi açma. Backup expiry kullanıcı silme politikasında açıklanır.

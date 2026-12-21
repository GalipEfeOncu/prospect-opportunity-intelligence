# ADR 0024: M1 B1 yerel web temeli ve araç zinciri

- Status: accepted
- Date: 2026-12-11
- Owner: proje yürütücüsü
- Supersedes: [ADR 0012](0012-monorepo-build-tooling.md)
- Scope: çalışma araçları ve yerel demo başlangıcı. [Web](0001-web-framework.md), [kimlik](0008-auth.md), [veri tabanı](0003-database-provider.md) ve [yerel demo](0021-zero-provider-cost-demo.md) kararlarını somutlaştırır.

## Context

M1 B1, sürümü sabit bir web uygulamasının temiz kurulum ve kontrollerini, yerel giriş ve kayıt okumasıyla göstermelidir. Node 24.21.0 pininden sonra 24 LTS güvenlik düzeltmeleri yayımlandı.

## Options considered

- Yalnız bir ön yüz maketi. En az kurulumla açılır. Kimlik ve gerçek veri erişimini doğrulamaz.
- Barındırılan ücretsiz Supabase projesi. Kurulumu devreder. Sunumu internet ve hesap erişimine bağlar.
- Next.js ve yalnız gereken Supabase yerel servisleri. İlk kurulumda paket ve imaj indirilir. Giriş, SQL ve çalışma alanı okuma bilgisayarda sınanır.

## Decision

pnpm workspace ve pnpm 12.9.1 korunur. Node 24.24.0 LTS güvenlik sürümü ve uygulama bağımlılıkları tam sürümle sabitlenir. Next.js 16.5.1 App Router, React 19.3.1 ve TypeScript strict kullanılır. ESLint ve Prettier uygulama kapsamındaki kontrolleri çalıştırır. Node'un test çalıştırıcısı yapılandırma sınırını, Playwright yerel giriş ve çıkışı doğrular. Uygulama bağımlılıkları ve lockfile birlikte güncellenir.

B1, Supabase Auth ve PostgreSQL ile bir sentetik çalışma alanını okur. Supabase CLI 3.6.0'ın iki yerel yolunda Windows'ta ağ dışına açık dinleyiciler gözlendi. Bu yüzden yerel kurulum Docker Compose ile Supabase Postgres, Auth ve PostgREST imajlarını çalıştırır. Web ve Nginx API geçidi 127.0.0.1'e bağlanır. Diğer servisler Compose ağı içinde kalır. İmajlar digest ile, SQL değişiklikleri tarihli migration ile sabitlenir.

Yerel kurulum sentetik kullanıcıyı üretir. Tarayıcı, kullanıcı oturumunun süreli ve `HttpOnly` çerezini taşır. Sunucu kimliği Supabase Auth ile doğrular ve okuma isteği kullanıcının yetkisiyle RLS'den geçer. B1 oturumu süresi dolduğunda kullanıcı yeniden demoya girebilir. Yerel yönetim anahtarı web uygulamasının yapılandırmasına eklenmez.

Bu aşamada desteklenen çalışma profili `demo`. Profil ve Supabase adresi sunucu yapılandırmasından çözülür. Loopback dışı hedef ve yönlendirmeler reddedilir. Uygulama uzak yazı tipi, analitik veya ticari sağlayıcıya bağlanmaz. İlk giriş ekranındaki CSS mevcut tasarım tokenlarını uygular. Tam uygulama kabuğu ve bileşen genişlemesi B4 işidir.

## Consequences

Yerel giriş, SQL değişikliklerinin tekrar çalıştırılması ve kullanıcı yetkisi gerçek servislerle doğrulanabilir. İlk kurulum Docker, disk ve indirme süresi gerektirir. B1 bir giriş ve okuma akışı sağlar. İki kullanıcılı ürün izolasyonu, görevler ve tam çevrimdışı demo kendi M1 işlerinde tamamlanır. Next lint bağımlılıklarının ESLint 10 uyumu ve geçiş tetikleyicisi [D11'de](../../engineering/technical-debt.md) kayıtlıdır.

## Rollback

Araç zinciri ve lockfile birlikte geri alınır. Geliştirme uygulaması ile projeye ait yerel Supabase servisleri durdurulabilir. Yerel demo verisinin silinmesi ayrı bir işlemdir.

## Revisit trigger

Güvenlik yaması, çalışma ortamı uyumsuzluğu, oturum yenileme ihtiyacı veya ilk ölçümde yerel kurulum kaynaklarının sunumu engellemesi.

## Evidence

[Node 24.24.0 güvenlik sürümü](https://nodejs.org/en/blog/release/v24.24.0) · [Next.js kurulum belgeleri](https://nextjs.org/docs/app/getting-started/installation) · [Supabase Docker servisleri](https://supabase.com/docs/guides/self-hosting/docker) · [Docker port bağlama](https://docs.docker.com/reference/compose-file/services/#ports) · [Playwright görünüm ayarları](https://playwright.dev/docs/emulation)

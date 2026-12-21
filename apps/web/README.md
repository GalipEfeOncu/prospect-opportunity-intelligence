# Yerel web uygulaması

Node.js 24.24.0, pnpm 12.9.1 ve Docker Compose v2 gerekir. Docker'ı başlat ve depo kökünde çalıştır.

```sh
pnpm install --frozen-lockfile
pnpm demo:setup
pnpm dev
```

Tarayıcıda <http://127.0.0.1:3000> adresinde **Demoya gir** ile sentetik **Örnek Ajans** çalışma alanını açabilirsin. **Teklifler** bölümünde yeni bir teklif ekle veya kayıtlı teklifi düzenle. **Yeni araştırma** ile teklif seçip pazarı ve analiz tavanını belirle. Sonuçta bir aday seçip **Taslak hazırla** ile kanıta bağlı yerel şablon taslağını aç. Mevcut yerel veriyle denemek için önce `pnpm demo:setup` çalıştır. Yeni migration eklenir, veri silinmez. `demo:setup` yerel Supabase servislerini başlatır ve SQL migration'larını uygular. Uygulama `127.0.0.1:3000`, API geçidi `127.0.0.1:54321` kullanır.

İlk kurulum paket ve Docker imajı indirir. İmaj boyutlarının Docker tarafından raporlanan toplamı yaklaşık 1,81 GB. Windows 11 ve Docker Desktop denemesinde Docker motoruna yaklaşık 7,9 GB bellek ayrılmıştı. İmajlar hazırken boş veri tabanıyla başlangıç 9,1 saniye, mevcut veriyle yeniden başlatma 6,8 saniye sürdü. Bunlar tek makinedeki gözlemlerdir.

Terminalde Ctrl+C web sunucusunu kapatır. `pnpm demo:stop` yerel Docker servislerini durdurur ve veriyi korur. `pnpm demo:setup` yeniden başlatmak için tekrar çalıştırılabilir. Kurulumun yazdığı `supabase/.env.local` ve `apps/web/.env.local` dosyaları Git dışında kalır. Bu ayarlar otomatik üretilen yerel demo kimliğine aittir.

## Kontroller

Normal `pnpm dev` veya `pnpm start` web sunucusuyla beraber sentetik araştırma işleyicisini başlatır. Elazığ örnekleri tamamlanan, kısmi ve ulaşılamayan kayıtları gösterir. Malatya örnek keşfi boş sonuç üretir. Kaynak gözlemlerinin URL'leri sentetik adreslerdir.

```sh
pnpm check:docs
pnpm check:web
pnpm test:db
pnpm --filter @prospect/web exec playwright install chromium
pnpm test:browser
```

`check:web` domain paketini derler, ardından web biçim, lint, tip, birim testleri ve derlemesini çalıştırır.

`test:browser` önceden `pnpm check:web` ile derlenen uygulamayı yerel 3100 portunda başlatır. Masaüstü ve 390 piksel için ayrı geçici Supabase verileri kurar ve sonrasında kaldırır. Giriş, teklif sürümü, araştırma formu, bağlantı kesintisi sonrası tekrar ve Ayarlar tarayıcıdan sınanır.

`test:db` ayrı bir geçici Supabase projesini yerelde rastgele bir portta açar ve testten sonra kendi veri hacmini kaldırır. Çalışma alanı ayrımı, tekrarlanan istek, kota yarışı ve işlem geri alma gerçek veri tabanında sınanır. Kullanımdaki demo verileri korunur.

## Araçlar

| Araç | Neden kullanılıyor? | Lisans |
| --- | --- | --- |
| Next.js ve React | Türkçe ekran, sunucu işlemleri ve yerel derleme | MIT |
| Supabase JS | Yerel Auth ve kullanıcının kendi yetkisiyle veri okuma | MIT |
| TypeScript ve tip paketleri | Kod derlenmeden tip hatalarını bulma | TypeScript Apache-2.0, tip paketleri MIT |
| ESLint, Next lint yapılandırması, Prettier | Statik kontrol ve tutarlı biçim | MIT |
| Playwright | Gerçek tarayıcıda masaüstü ve dar görünüm | Apache-2.0 |

Sürümler [paket manifestinde](package.json), kararlar [ADR 0024](../../docs/architecture/adr/0024-local-web-foundation.md) ve [çalışma profillerinde](../../docs/architecture/execution-profiles.md) bulunur.

# ADR 0021: Ücretsiz yerel sunum ve ticari ortam için ortak çekirdek

- Status: accepted
- Date: 2026-10-07
- Owner: proje yürütücüsü
- Supersedes: [ADR0007](0007-deployment.md)
- Scope: ortam, bağımlılık ve maliyet tasarımı; çalışan ortam henüz yok.

## Context

Kullanıcı sunumda tamamen ücretsiz sonuç gösterebilmek, aynı projeyi sonra uygun ticari altyapıya taşıyabilmek istiyor. Süresi/kotası değişen bulut denemeleri zorunlu sunum bağımlılığı olamaz. M1 sentetik demo kapısı ve modüler monolit korunur.

## Options considered

Ücretsiz bulut kotaları; ayrı ve sonradan atılacak frontend maketi; zorunlu yerel LLM; ortak domain/API/SQL ile yerel sentetik adaptörler. Son seçenek seçildi.

## Decision

Varsayılan demo profili bilgisayarda çalışır: Next.js Node uygulaması, yerel Supabase PostgreSQL/Auth, aynı RLS/migrationlar, yerel görev adaptörü, sentetik keşif/HTML, kurallı çıkarma/puan ve şablon taslak. Yerel görev yürütücüsü uygulamanın aynı servislerini/outboxını kullanır; yeni mikroservis ürünü değildir. Görev durumu/iptal/tekrar/silme davranışı demoda da gerçek olmalı. Fixture senaryoları ve üretim sağlayıcıları ayrı bağlanır; değerlendirme paketinin test yanıtları production pathine import edilmez.

İlk paket/container/varlık indirme ve build internet gerektirebilir. Sunum öncesi hazırlıktan sonra yeniden başlatma ve ana akış dış internet olmadan çalışmalı; font/CDN/analytics/remote auth/AI/search/ödeme bağımlılığı yok. Yalnız gerekli localhost/container içi bağlantılara izin. Harici secret gerekmez; yalnız local DB/Auth anahtarları ayrı ortamda, public servise açılmadan kullanılır. Donanım/elektrik ve ilk indirme dışında sağlayıcı kullanımı için ödeme/abonelik/kredi kartı gerekmez; barındırılan genel internet hizmetinin süresiz ücretsiz olacağı vaat edilmez.

Demo/live profili sunucu başlangıcında seçilir; istemci bunu değiştiremez. Demo dış çağrıyı ve ödeme bağlantılarını reddeder; ortamda gerçek anahtar bulunsa bile kullanmaz. Live yapılandırması eksikse hata verir, sessiz demo cevabı döndürmez. Profil/veri kökeni ve üretim yöntemi kayıt/yanıt/exportta görünür; karışık veri kümeleri kıyaslamaya sokulmaz. Demo reset yalnız yerel demo DBsi ve sentetik kayıtlar için çalışabilir.

Ticari hedef topoloji Vercel web + Supabase hosted DB/Auth + Trigger.dev görev + izinli keşif + OpenAI adaptörü olarak korunur. Bunlar kesin en iyi/üretime hazır ilan edilmez; M2–M4 maliyet/kalite/egress/restore/kaynak şartlarına bağlıdır. Domain kuralları, API sözleşmeleri ve SQL migrationlar ortak kalır. Geçiş yalnız anahtar girme işi değildir: ayrı DB/secret, provider sözleşme testleri, gerçek kaynak/model deneyleri, tenant/egress/restore ve billing doğrulaması gerekir. Sentetik kayıtlar ticari müşteri verisine taşınmaz.

## Consequences

Bir ürün, iki açık çalışma profili; sağlayıcı değişiminde arayüz ve puanlama baştan yazılmaz. Yerel container kaynak ihtiyacı sunum bilgisayarında ölçülmeli. Sentetik sonuçlar mühendislik davranışını gösterir; gerçek müşteri/AI/tarama başarısını göstermez. İhtiyaç duyulursa yerel gerçek model ADR0020 yolundan ayrıca değerlendirilir.

## Rollback

Ticari flagleri kapatıp yerel demo profilini çalıştır; productionı fixture ile sessizce doldurma. Önceki bulut bağımlı sunum yaklaşımına dönme. Veri/migration geri dönüşü yedek ve restore planıyla yapılır.

## Revisit trigger

Sunum donanımı yetersizliği, gerçek çevrimdışı AI ihtiyacı, müşteriye geçiş veya ölçülmüş host maliyet/uyumluluk sorunu. Hiçbiri ücretsiz demo yolunu otomatik kaldırmaz.

## Evidence

2026-10-07: [Supabase yerel geliştirme](https://supabase.com/docs/guides/local-development) ücretsiz, offline ve yerel Auth/Postgres imkanını belgeliyor. [Next.js self-hosting](https://nextjs.org/docs/app/guides/self-hosting) Node üzerinde çalıştırmayı belgeliyor. Bu projede kurulum/performans/offline test henüz yapılmadı. Ayrıntı: [çalışma profilleri](../execution-profiles.md).

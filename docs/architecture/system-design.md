# Sistem tasarımı

Durum: M0 geliştirme tasarımı; uygulanmadı. [ADR dizini](adr/README.md) kararların gerekçesidir. Tek modüler monolit; uzun görevler ayrı runtime kullanır.

```mermaid
flowchart LR
  U[Kullanıcı] --> W[Next.js ekran ve API]
  W --> DB[(PostgreSQL / RLS)]
  DB --> O[Outbox]
  O --> J[Görev adaptörü]
  J --> D[Sınırlı firma keşfi]
  D --> F[Güvenli HTTP toplama]
  F --> E[Kural / gerektiğinde AI çıkarma]
  E --> V[Kanıt doğrulama]
  V --> S[Sabit rubric puanı]
  S --> DB
  DB --> W
  W --> T[Seçilen kanıtla taslak işi]
  T --> DB
```

## Katmanlar

- `apps/web`: sayfa/route, auth, uygulama servisleri, repository ve görev wiring. `src/server` iş koordinasyonu; ileride `src/tasks` aynı servisleri çağırır. UI domain tiplerini kullanabilir, server secretlarını import edemez.
- `packages/domain`: teklif/gözlem/puan şeması, sürüm, saf kurallar; dış I/O yok.
- `packages/providers`: SearchProvider, SafeFetcher, EvidenceExtractor, DraftGenerator, JobScheduler, BillingProvider adaptörleri. Mock/live açık ayrılır; credential yoksa sessiz gerçek servis yerine demo üretme.
- `packages/evaluation`: sentetik HTML ve beklenen sonuçlar, değerlendirme komutları. Üretim pathine import edilmez.

## Bir araştırma

1. Sunucu session ve tenant üyeliğini doğrular; teklif sürümünü kilitler. İstek şeması ve idempotency key kontrol edilir.
2. Tek transaction: quota reservation + analysis_run + outbox. Aynı key/farklı içerik 409; aynı içerik mevcut sonucu döndürür.
3. Dispatcher outboxı lease ile alır. Görev tenant/run IDs taşır; secret veya HTML taşımaz. DB durumunu doğrular.
4. Kaynak flagi ve azami bütçe kontrol edilir. Keşif adayları lisans kapsamında; domain eşleşmesi doğrulanır. robots/terms/URL güvenlik kontrolünden sonra sınırlı sayfa alınır.
5. HTML inert metin olarak ayrıştırılır. Basit bulgular kurallardan; belirsiz dil için şemalı AI. Kanıt spanının gerçekten varlığı ve iddiayı desteklemesi denetlenir.
6. Saf score fonksiyonu immutable service/rubric sürümüyle çalışır. Aynı girdi aynı puan. Sonuçta olgu, çıkarım ve bilinmeyen ayrı.
7. Adım sonunda attempt ve maliyet ledgerı uzlaştırılır. Retry tahsilatı ve kullanıcı kotasını iki kez saymaz. İptal/tombstone sonrası commit yok.
8. Kullanıcı seçtiğinde ayrı taslak işi; iddia referansları onaylı kanıta bağlıdır. Server kota/izin kontrolü yeniden yapılır.

## Stack ve seçim sınırı

Next.js/TypeScript; Tailwind + seçili shadcn/ui; Supabase PostgreSQL/Auth ve SQL migration; Trigger.dev Node görevleri; Crawlee/Cheerio HTTP; kontrollü Playwright fallback. Model başlangıç adayı GPT-6 Luna, karşılaştırma Gemini 3.5 Flash-Lite. Brave keşif adayı kaynak hakları nedeniyle henüz canlı onaylı değil. Checkout adayı Lemon Squeezy; önce ücretsiz entitlement.

Sürümler runtime/package manager hariç bağımlılık eklenen M1de tam pinlenecek. ORM, Redis, vector DB, LangChain, mikroservis ve genel agent browser eklenmeyecek; ihtiyaç ölçülürse ADR gerekir. Bileşen/SDK tercihleri bağımlılık gerekçesine yazılır.

## Öğrenme ve yayın

M1 fixture ortamı internet/API anahtarı olmadan demo verebilmeli; DB gerekiyorsa yerel kurulum açıkça belgelenir. Hosted preview bile otomatik production değildir. [API](../api/contract.md), [veri modeli](../database/data-model.md), [güvenlik](../security/threat-model.md), [maliyet](../operations/observability-cost.md) birlikte geçerlidir.

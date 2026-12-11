# İç API sözleşmesi v1 — tasarım

Henüz ürün endpointleri uygulanmadı. Authenticated tenant sunucuda sessiondan çözülür; gövdedeki tenant_id yetki kaynağı değildir. Teklif sürümü, gözlem ve puan dökümünün ilk iç tipleri [domain paketinde](../../packages/domain/README.md) yer alır. HTTP gövdesi doğrulaması ve JSON alanlarına eşleme endpoint işiyle yapılacak.

## Kaynaklar

- `POST /api/v1/offers`: onaylı hizmet/koşullar; immutable version üretir. `PATCH /offers/{id}` yeni version ekler, eski runı değiştirmez.
- `POST /api/v1/analysis-runs`: `offer_version_id`, `mode: discovery|domains`, sektör/bölge veya domain listesi, `target_count` (1–20), `min_fit` (0–100); Idempotency-Key zorunlu. 202 + run_id, state, quota reservation, sınırlar. Aday tarama bütçesi sonuç sayısından ayrıdır.
- `GET /api/v1/analysis-runs/{id}`: state, counts (aday/analiz/uygun/bilinmeyen), stop_reason, kısmi sonuç, pagination. Limit en çok 50; cursor tenant/run scoped.
- `GET /api/v1/analysis-runs/{id}/candidates/{candidateId}`: score_components, coverage, freshness, evidence ve limitations.
- `POST /api/v1/analysis-runs/{id}/cancel`: tekrar güvenli iptal; uçuşta çağrı olabileceği belirtilir.
- `POST /api/v1/feedback`: candidate/run, seç/ele/belki/yetersiz, sınırlı reason enum ve kısa opsiyonel not.
- `POST /api/v1/draft-jobs`: aynı runa ait seçili candidate IDleri (1–20), offer version, dil/ton/CTA; ayrı kota + idempotency; 202. Alıcı adresi alanı yok. Gönderilen offer version runın sürümüyle aynı olmalı; farklıysa 409 ve yeniden araştırma gerekir. İstenen taslak sayısı kalan hakkı aşarsa kullanıcı seçimi daraltmadan işe başlanmaz.
- `GET /api/v1/draft-jobs/{id}`; `PATCH /api/v1/drafts/{id}`: version/If-Match ile düzenleme; eski kanıt uyarısı.
- `POST /api/v1/exports`: seçili IDler, izinli şirket/kanıt/taslak alanları; CSV formula injection önleme, tenant ve source export hakkı kontrolü.
- `GET /api/v1/usage`: plan, dönem, kullanılan/ayrılmış/kalan hak; sağlayıcı secret/fatura dökümü değil.
- `DELETE /api/v1/analysis-runs/{id}`: 202 deletion job; tombstone. `POST /api/v1/account-deletion`: yeniden doğrulama ve iş durumu.

## Yanıt kuralları

M1 B3'ün iç Supabase çağrısı `start_analysis_run`, yerel keşif için teklif sürümü, çalışma alanı, istek anahtarı, normalleştirilmiş sektör/bölge, hedef sayı, tamsayı eşik ve analiz tavanını alır. Üyeliği oturum kimliğiyle kontrol eder. Aynı çalışma alanında aynı anahtar ve aynı içerik mevcut `run_id` ve durumu döndürür. İçerik değişirse 409, hak yetersizse 429, çalışma alanı veya teklif erişilemiyorsa 404 döner. Ayrı bir aktif iş varken yeni istek 409 alır. [ADR 0026](../architecture/adr/0026-atomic-research-admission.md)

Kanıt: `id,url,observed_at,source_kind,extraction_method,confidence_band,status,excerpt?,limitations,freshness`. Excerpt yalnız izinliyse. Score `fit_score` ve `rubric_version`; `purchase_probability` yok.

Puanlamaya giren kaynak izni, eşleşme ve gözlem durumu sunucudaki doğrulama adımından gelir. API istemcisi bu alanları göndererek puan katkısı oluşturamaz.
401 giriş yok; 404 bulunamadı/başka tenant kaydı; 409 idempotency veya version çakışması; 422 desteklenmeyen teklif/geçersiz girdi; 429 kota (reset_at); 503 provider kapalı. Hata: `code,message,request_id,retryable`; stack/prompt/raw HTML yok.

## M4 uzantısı

Hosted checkout ve imzalı provider webhook endpointi billing ADRye göre eklenecek. Browser dönüşü ödeme kanıtı değildir. M5 market-report endpointi henüz yok; uygulanmayan contract varmış gibi sunma.

## Demo/live veri kökeni — 2026-10-07 tasarım eki

[ADR0021](../architecture/adr/0021-zero-provider-cost-demo.md) kapsamında run `execution_profile: demo|live`, `data_origin: synthetic|live` taşır; sunucu profil kaynağıdır, istemci değiştiremez. Taslak `generation_method: template|llm|fixture` ve yalnız gerçek model çağrısında model sürümü taşır. Get/list/export bu ayrımı kaybetmez. Demo için ayrı yerel DB, live için ayrı DB; sentetik kayıtlar ticari veri setine aktarılmaz. Bu alanlar henüz uygulanmadı/migrate edilmedi.

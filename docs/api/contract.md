# İç API sözleşmesi v1 — tasarım

B4, yerel demo için `POST /api/v1/offers`, `PATCH /api/v1/offers/{id}` ve `POST /api/v1/analysis-runs` rotalarını uygular. Çalışma alanı oturumdan çözülür. Formlarda istemci çalışma alanı kimliği gönderemez. Teklif sürümü, gözlem ve puan tipleri [domain paketinde](../../packages/domain/README.md). Diğer yollar tasarım kapsamındadır.

## Kaynaklar

- `POST /api/v1/offers`: `name`, `problem`, `regions`, isteğe bağlı `exclusion` ve tam TL cinsinden `price_min`/`price_max` kabul eder. 201 ve `offer_id`, `version_id`, `version` döndürür. `PATCH /api/v1/offers/{id}` ayrıca `expected_version` ister, yeni sürüm ekler ve 200 döndürür. Başka bir düzenleme varsa 409 verir.
- `POST /api/v1/analysis-runs`: B4 `offer_version_id`, `mode: discovery`, `sector`, `region`, `target_count` (1–20), `min_fit` (0–100) ve `max_analyses` (en az hedef, en çok 20) kabul eder. `Idempotency-Key` zorunlu. 202 ve `run_id`, `state`, `reserved_units` döner. Yerel keşif için seçili teklif sürümünün bölgesi kullanılır. Domain listesi sonraki aşamadır.
- `GET /api/v1/analysis-runs/{id}`: state, counts (aday/analiz/uygun/bilinmeyen), stop_reason, kısmi sonuç, pagination. Limit en çok 50; cursor tenant/run scoped.
- `GET /api/v1/analysis-runs/{id}/candidates/{candidateId}`: score_components, coverage, freshness, evidence ve limitations.
- `POST /api/v1/analysis-runs/{id}/cancel`: planlanan genel rota. B5 yerel ekranda aynı işi oturum doğrulamalı sunucu eylemiyle yapar. İptal tekrar edilebilir ve geç kalan yayını engeller.
- `POST /api/v1/feedback`: candidate/run, seç/ele/belki/yetersiz, sınırlı reason enum ve kısa opsiyonel not.
- `POST /api/v1/draft-jobs`: aynı runa ait seçili candidate IDleri (1–20), offer version, dil/ton/CTA; ayrı kota + idempotency; 202. Alıcı adresi alanı yok. Gönderilen offer version runın sürümüyle aynı olmalı; farklıysa 409 ve yeniden araştırma gerekir. İstenen taslak sayısı kalan hakkı aşarsa kullanıcı seçimi daraltmadan işe başlanmaz.
- B6.1 yerel demoda genel `draft-jobs` rotası yoktur. Oturum doğrulamalı sunucu eylemi, `create_candidate_draft(tenant, run, candidate, offer_version)` veri tabanı çağrısını yapar. Çağrı metin, konu veya cümle listesi kabul etmez. Metin veri tabanında kayıtlı gözlemden ve araştırmanın sabit teklif sürümünden üretilir. Hatalar: 401 `authentication_required`, 404 `workspace_not_found` / `run_not_found` / `candidate_not_found`, 409 `offer_version_mismatch` / `run_not_ready`, 422 `no_usable_evidence` / `candidate_not_draftable`. Tekrar çağrı aynı taslağı döndürür (`created: false`). Taslak üretimi yerel şablondur ve kota harcamaz. [ADR 0031](../architecture/adr/0031-evidence-grounded-template-drafts.md)
- B6.2 `PATCH /api/v1/drafts/{id}` için `If-Match: "<revision>"`, `subject_style`, `closing_style` ve sıralı `positions` kabul eder. 200 yeni sürüm ve `ETag`, `409` eski sürüm, `422` uygunsuz seçim veya güncel olmayan dayanak verir. Çalışma alanı oturumdan çözülür. [ADR 0032](../architecture/adr/0032-versioned-draft-edit-and-export.md)
- B6.2 `POST /api/v1/exports` aynı araştırmanın `run_id`, `draft_ids` (1–20) ve `format` alanlarını kabul eder. `csv` seçili taslaklar için 200 ek dosya döndürür. `clipboard` tek taslak ve `revision` ister, güncel konu ve gövdeyi düz metin döndürür. Eksik ya da başka çalışma alanındaki seçimler 404, eski sürüm 409, dayanağı güncel olmayan taslaklar 422 döndürür. CSV firma, konu, gövde, teklif sürümü ve sentetik kökenle sınırlıdır. [ADR 0032](../architecture/adr/0032-versioned-draft-edit-and-export.md)
- `GET /api/v1/draft-jobs/{id}` toplu taslak işi için tasarım kapsamındadır.
- `GET /api/v1/usage`: plan, dönem, kullanılan/ayrılmış/kalan hak; sağlayıcı secret/fatura dökümü değil.
- `DELETE /api/v1/analysis-runs/{id}`: 202 deletion job; tombstone. `POST /api/v1/account-deletion`: yeniden doğrulama ve iş durumu.

## Yanıt kuralları

B5 sonuç ekranı, çalışma alanına özel aday ve gözlem tablolarını sunucudan okur. Saklanan puan dökümü her kuralın katkısını ve gözlem kimliğini taşır. Zaman, kaynak URL'si, alıntı ve kapsam gözlemle birlikte sunulur. Dış istemci sonuç yazamaz. [ADR 0028](../architecture/adr/0028-local-fixture-research-worker.md)

M1 B3'ün iç Supabase çağrısı `start_analysis_run`, yerel keşif için teklif sürümü, çalışma alanı, istek anahtarı, normalleştirilmiş sektör/bölge, hedef sayı, tamsayı eşik ve analiz tavanını alır. Üyeliği oturum kimliğiyle kontrol eder. Aynı çalışma alanında aynı anahtar ve aynı içerik mevcut `run_id` ve durumu döndürür. İçerik değişirse 409, hak yetersizse 429, çalışma alanı veya teklif erişilemiyorsa 404 döner. Ayrı bir aktif iş varken yeni istek 409 alır. [ADR 0026](../architecture/adr/0026-atomic-research-admission.md)

Kanıt: `id,url,observed_at,source_kind,extraction_method,confidence_band,status,excerpt?,limitations,freshness`. Excerpt yalnız izinliyse. Score `fit_score` ve `rubric_version`; `purchase_probability` yok.

Puanlamaya giren kaynak izni, eşleşme ve gözlem durumu sunucudaki doğrulama adımından gelir. API istemcisi bu alanları göndererek puan katkısı oluşturamaz.
401 giriş yok; 404 bulunamadı/başka tenant kaydı; 409 idempotency veya version çakışması; 422 desteklenmeyen teklif/geçersiz girdi; 429 kota (reset_at); 503 provider kapalı. Hata: `code,message,request_id,retryable`; stack/prompt/raw HTML yok.

## M4 uzantısı

Hosted checkout ve imzalı provider webhook endpointi billing ADRye göre eklenecek. Browser dönüşü ödeme kanıtı değildir. M5 market-report endpointi henüz yok; uygulanmayan contract varmış gibi sunma.

## Demo/live veri kökeni — 2026-10-07 tasarım eki

[ADR0021](../architecture/adr/0021-zero-provider-cost-demo.md) kapsamında run `execution_profile: demo|live`, `data_origin: synthetic|live` taşır; sunucu profil kaynağıdır, istemci değiştiremez. Taslak `generation_method: template|llm|fixture` ve yalnız gerçek model çağrısında model sürümü taşır. Get/list/export bu ayrımı kaybetmez. Demo için ayrı yerel DB, live için ayrı DB; sentetik kayıtlar ticari veri setine aktarılmaz. Bu alanlar henüz uygulanmadı/migrate edilmedi.

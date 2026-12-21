# ADR 0031: Kanıta dayalı yerel şablon taslağı

- Status: accepted
- Date: 2026-12-20
- Owner: proje yürütücüsü
- Scope: M1 B6.1 yerel sentetik taslak. [ADR 0021](0021-zero-provider-cost-demo.md), [ADR 0028](0028-local-fixture-research-worker.md) ve [ADR 0026](0026-atomic-research-admission.md) ile birlikte geçerli. Düzenleme, kopyalama, CSV (B6.2) ve silme (B6.3) bu kararın dışında.
- Extended by: [ADR 0032](0032-versioned-draft-edit-and-export.md) B6.2'de şablon düzenleme ve çıktı kurallarını ekler.

## Context

Taslaktaki her firma cümlesi kayıtlı bir gözleme, her teklif cümlesi araştırmanın sabit teklif sürümüne dayanmalı. İstemci metni kendisi gönderirse, geçerli bir gözleme bağlı uydurma bir cümle kaydedilebilir. Gözlemler zamanla eskir. Taslak kaydedildikten sonra dayanağın süresi dolarsa kullanıcıya ne gösterileceği de belirsizdi.

## Options considered

- İstemci veya uygulama sunucusu cümleleri üretir, veri tabanı yalnız referansları doğrular. Referans geçerli, metin uydurma olabilir. Sınır uygulama koduna bağlı kalır.
- Uygulama sunucusu cümleleri üretir, veri tabanı metni kayıtlı gözlemle karşılaştırır. İki yerde şablon mantığı gerekir ve doğrudan SQL yazan biri atlatabilir.
- Veri tabanı metni kendisi üretir. İstemci yalnız aday ve teklif sürümü kimliğini gönderir. Tetikleyiciler her yazma yolunda aynı kuralı yeniden denetler.

## Decision

Üçüncü seçenek. `create_candidate_draft(tenant, run, candidate, offer_version)` tek yazma yoludur. Parametre olarak metin, konu, gövde veya cümle listesi almaz. Metin istemci verisinden gelmez: firma cümleleri `research_observation.excerpt` değerinden, teklif cümlesi `offer_version.definition.problemSolved` değerinden, konu ve gövde sabit şablondan üretilir. Fazladan `p_body` veya `p_claims` gönderen çağrı fonksiyonla eşleşmez ve 404 alır.

Veri sınırında dört kural vardır ve doğrudan SQL yazan veri tabanı sahibi için de geçerlidir:

1. `research_draft_claim` satırı eklenirken tetikleyici, firma cümlesinin metnini aynı çalışma alanı, araştırma ve adaya ait gözlemin kaydedilmiş alıntısıyla birebir karşılaştırır. Teklif cümlesini taslağın sabit teklif sürümüyle karşılaştırır. Eşleşmezse `draft_claim_not_grounded`.
2. Aynı tetikleyici gözlemin kullanılabilir olmasını ister: destekleyen gözlem, izinli kaynak, yüksek veya orta güven, 30 gün ve kaynak son kullanma süresi içinde, taslağa uygun sinyal türü. Eski, çürüten, çelişkili veya erişilemeyen gözlem cümle olamaz. Kurallar domain paketindeki `usableObservation` kurallarını izler. Fark zamandadır: oluşturma anında eskiyen gözlem reddedilir, açılışta işaretlenir.
3. Cümle satırları güncellenemez. Değişiklik yeni kayıt gerektirir.
4. Ertelenmiş kısıt tetikleyicileri taslak eklendiğinde veya güncellendiğinde ve bir dayanak eklendiğinde veya silindiğinde işlemin son hâlini denetler. Kalan taslağın konusu ve gövdesi kayıtlı cümlelerden yeniden üretilebilmelidir. En az bir firma cümlesi ve tam bir teklif cümlesi gerekir. Taslak ve dayanakları birlikte kaldırıldığında tutulacak metin kalmaz.

Bileşik yabancı anahtarlar çalışma alanı, araştırma, aday ve teklif sürümü tutarlılığını sağlar. Araştırmanın teklif sürümüyle uyuşmayan sürüm `offer_version_mismatch` (409) olur. Kullanılabilir gözlem yoksa taslak oluşmaz (`no_usable_evidence`, 422). Tablolara doğrudan yazma izni yoktur. İşlem, kabul, yayın ve iptalle aynı çalışma alanı satır kilidini alır. Aynı aday ve teklif sürümü için tek taslak vardır. Tekrar istek mevcut kaydı döndürür, eşzamanlı iki istek tek kayıt üretir.

Şablon en çok dört gözlem alıntısını kullanır. Her alıntı 1.000 karaktere kadar tam saklanır. 5.200 karakterlik gövde sınırı, dört alıntıya ek olarak aday ve teklif adını, teklif açıklamasını ve sabit şablon metnini kapsar. [Tamamlayıcı migration](../../../supabase/migrations/20261221000000_draft_render_integrity.sql) önceki yerel kurulumları da günceller ve mevcut taslakları denetler.

Taslak yerel şablonla üretilir (`generation_method = template`, `data_origin = synthetic`) ve gönderim yoktur. Model çağrısı olmadığı için B6.1'de ayrı taslak kotası ayrılmaz. Model veya canlı kaynak eklenirse `draft-jobs` kotası ve idempotency anahtarı bu karardan önce yeniden değerlendirilir.

### Taslak oluştuktan sonra dayanağın süresi dolarsa

Saklanan taslak değişmez. Metin ve cümle kayıtları olduğu gibi kalır. Taslak her açıldığında domain paketindeki `reviewDraft`, şimdiki zamanla her cümlenin gözlemini yeniden değerlendirir. Eski, süresi geçmiş, kayıttan kalkmış veya artık kullanılamayan bir firma gözlemi varsa taslak **İnceleme gerekli** durumuna geçer ve sayfanın başında açıklama çıkar. İlgili cümle ayrıca **Kanıtın süresi geçti** veya **Kanıt kullanılamıyor** etiketiyle işaretlenir. Cümle silinmez ve gizlenmez. Teklif cümleleri sabit sürüme bağlı olduğundan süre dolmaz. Dayanağı olmayan bir taslak hazır sayılmaz. Güncel taslak için araştırma yeniden çalıştırılır. B6.2 kopyalama ve CSV, **İnceleme gerekli** durumundaki taslağı engellemelidir. Durum veri tabanında saklanmaz, her açılışta hesaplanır. Böylece zamanlanmış iş gerekmez ve eski durum kalmaz.

## Consequences

Uydurma cümle, istemciden, yanlış gözleme bağlanarak veya doğrudan SQL ile kaydedilemez. Bedeli iki yerde kural bulunması: kullanılabilirlik kuralı SQL'de (oluşturma anı) ve domain paketinde (açılış anı) yazılıdır. Ayrışma riskini DB negatif testleri ve domain birim testleri sınırlar. Bu borç [D12](../../engineering/technical-debt.md) olarak kayıtlı. Şablon metni SQL'dedir. Cümle düzenleme (B6.2) gövde kuralını gevşetecektir: düzenlenmiş gövde ve cümle bağları için yeni bir karar ve test gerekir. Silme (B6.3) cümle, taslak, gözlem ve aday sırasını ve aynı çalışma alanı kilidini izlemelidir. Cümle tabloları bu amaçla silmeye kapatılmadı.

## Rollback

Arayüzde taslak eylemi kaldırılır. `create_candidate_draft` izni geri alınır. Kayıtlı taslaklar varsa tablolar ileri migration ile kaldırılır. Silinen veri B6.3 yaşam döngüsüne tabidir. Demo verisinde başka tabloya bağlı kayıt yoktur.

## Revisit trigger

Model tabanlı taslak, canlı kaynak, kullanıcı tarafından düzenlenen gövde, çok dilli şablon veya taslak sayısına bağlı kota geldiğinde.

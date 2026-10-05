# Gözlenebilirlik ve maliyet

Trace/run/attempt/tenant pseudonym, provider/model/prompt/rubric sürümü, kaynak ID, süre, units, para birimi, rate snapshot. Raw HTML, cookie, kişisel veri, prompt veya query string loglanmaz.

## Ölçümler

Queue bekleme, adım/firma/run p50/p95; retry/timeout/policy denial; candidate→analysis→eligible sayıları; evidence support/unknown; draft claim rejection; quota reservation/release; gerçek provider gideri. Kullanıcı seçim ve ikinci kullanım ayrı ürün olayları. Runtime ve fatura ölçülmeden SLA veya analiz başına toplam fiyat ilan etme.

## Tekrarlanabilir örnek hesap (tahmin)

Kaynaklar: [tarihli fiyat notu](../research/implementation-decisions-2026-10-05.md). Varsayım: her 20 firma için 6 search request; her firma için 4.000 input/800 output Luna token; firmaların %20sine 1.500 input/400 output draft token. Cache indirimi, bölge premiumu ve ücretsiz kredi hesaba katılmaz. Retry 0 varsayımı açıkça iyimserdir.

`search = ceil(N/20) × 6 × 5/1000`
`extraction = N × (4000×0.10 + 800×0.50)/1_000_000`
`draft = N×0.20 × (1500×0.10 + 400×0.50)/1_000_000`

100 firma: search $0.15, çıkarma $0.08, draft $0.007, subtotal $0.237.
1.000 firma: $1.50 + $0.80 + $0.07 = $2.37.
10.000 firma: $15 + $8 + $0.70 = $23.70.

**Bu toplam ürün maliyeti değildir.** Search başına verimli aday dönüşü doğrulanmadı. HTTP/worker compute, DB/host, storage-rights planı, logs, auth email, ödeme komisyonu, vergi, destek, retry ve başarısız adaylar dahil değil. Tam maliyet bunlar ölçülmeden bilinmiyor. Güncel fiyat değişirse rate snapshot yenilenir.

Stress: iki kat model attempt, üç kat arama tüketimi ve artan başarısız firma oranını ayrıca hesapla; browser fallback ayrı senaryo. Sabit giderleri aktif müşteri sayısına bölmeden “kârlı” deme. Satış fiyatı bu küçük token subtotalından türetilmez.

## Kontrol

[Quota belgesi](../commercial/quotas.md) tek tavan kaynağı. Global/provider kill switch; maliyet tahminiyle provider fatura farkı reconcile edilir. Kota ve gerçek sağlayıcı gideri ayrı tutulur. Bilinmeyen fatura durumunda otomatik retry/top-up yok.

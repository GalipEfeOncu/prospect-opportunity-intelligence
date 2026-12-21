# 2026-10-07 — Veriyi yeniden kullanma ve sınırlı saklama

- Aşama: M1 öncesi mimari açıklaması; uygulama yok.
- Durum: mevcut DB/retention tasarımı açıklandı, yeniden kullanım detayları öneri. Yeni kabul edilmiş cache/ücret politikası veya ADR yok.

## Ne değişti?

Kod/mimari kararı değişmedi. Kullanıcının tekrar sorgu maliyeti ile sonsuz veri tutma arasındaki sorusu için mevcut sınırlar ve önerilen davranış ayrıldı.

## Yeni kavram

Cache/önbellek, yeniden hesaplama veya indirme yerine uygun durumdaki önceki sonucu kullanmaktır. Freshness/tazelik, sonucun hâlâ güncel kabul edilme sınırı; retention/saklama süresi ise kaydın ne kadar tutulacağıdır. Aynı şey değildir. Okumak kaydın gözlem zamanını veya silme süresini yenilemez.

## Veri nasıl akıyor?

Öneri: çalışma alanı ve sorgu kapsamı → mevcut kayıt/izin/sürüm/tazelik kontrolü → uygunsa kayıtlı sonuç → eksik/eski ise yetkili ve kotalı yeniden analiz. Var olan raporu açmak yeni araştırma başlatmamalı. Teklif veya puan kuralı değişirse eski kanıtın bu hizmete yeterli olup olmadığı kontrol edilmeli; yalnız skor değişimi kendi başına yeni dış çağrı gerektirmez.

Kaynak hakları uygunsa aynı çalışma alanında güncel kanıtı kullan; ham HTMLyi tutma. Taslakta aynı şirket/teklif/kanıt/prompt-model-sürüm/dil-ton koşulları dikkate alınır; başka şirkete veya eski kanıta ait taslak yeniden kullanılmaz. İlk hedef global firma havuzu değil; kullanıcı kapsamındaki araştırmalardır. Cross-tenant cache bu oturumda kabul edilmedi.

## Neden böyle?

Mevcut [ADR0018](../../architecture/adr/0018-retention.md) ve [veri politikası](../../security/data-privacy-policy.md): izinli analiz/kanıt/taslak 90 gün, operasyon logları 14 gün, kanıt tazelik sınırı 30 gün başlangıç varsayımı. Kaynak daha kısa süre diyorsa o geçerlidir. 30 gün hiçbir değişiklik olmayacağını garanti etmez; eski kayıt tarihsel olarak görünse de güncel aday diye kullanılmaz. Arama sonuçlarının cache süresi bu değerlerden otomatik türetilemez; kaynak hakkı ve sorgu davranışı ayrıca belirlenmelidir.

Sonsuz büyümeyi engellemek için TTL temizliği yanında çalışma alanı/global byte veya kayıt tavanı önerilir. Henüz sayı/admission/eviction uygulaması seçilmedi; bağlı kanıtı sessizce silme, saved raporun süresini sınırsız uzatma veya global veri paylaşımı varsayılmaz. Bunların kabulü API/schema/kota/retention belgeleri ve yeni ADR ile birlikte yapılmalı. Sağlayıcı masrafı ile kullanıcının plan kotası ayrıdır; yeni araştırma ücret politikasını bu açıklama değiştirmez.

## Nasıl kontrol edildi?

Mevcut DB/retention/quotas/privacy belgeleri okundu. Bu not ve MEMORY için `node scripts/check-docs.mjs` ve `git diff --check`. Canlı maliyet/cache-hit ölçümü veya uygulama testi yok.

## Sunumda anlatabilirsin

“Veritabanında yalnız araştırılan firmaların gerekli ve izinli bilgilerini sınırlı süre tutuyoruz. Önceki sonucu kullanmak için güncelliğini ve bu işe uygunluğunu kontrol edeceğiz. Saklayabiliyor olmamız verinin hâlâ güncel olduğu anlamına gelmiyor.”

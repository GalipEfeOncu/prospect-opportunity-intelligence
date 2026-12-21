# Önceden tanımlı değerlendirme protokolü v2

Durum: plan, sonuç yok. Tarih 2026-10-07. v2 değişikliği: kullanıcı tercihiyle eski model karşılaştırması kaldırıldı; ücretsiz B temel yöntemi ve C altında OpenAI adayı korundu. Henüz deney yapılmadığından sonuç sonrası ölçüt değişimi yok. İlk aile: appointment-intake-v1.

## Sorular

RQ1: Hizmete özel kanıtlı sıralama, basit sektör/bölge eşlemesine göre daha yararlı aday seçtiriyor mu?
RQ2: AI destekli çıkarma, kurallara göre doğruluğu/kapsamı nasıl değiştiriyor ve maliyeti ne?
RQ3: Kullanıcı araştırma süresi ve taslak düzenleme ihtiyacı nasıl değişiyor?

## Veri ve tekrar üretim

M1 sentetik pozitif/negatif/unknown/çelişkili/eski/engelli/injection HTML vakaları. Sentetik sonuçlar yalnız mühendislik kontrolü; gerçek pazar genellemesi değil.
M2 hedef 100–200 izinli firma. Örnekleme şehir/sektör ve kaynağı kayıtlı; arama indeksi yanlılığı açık. Firma/domain düzeyinde 60% geliştirme, 20% doğrulama, 20% kilitli test; aynı firmanın sayfaları farklı bölümlere sızmaz. Küçük testte sayı/kararsızlık açıklanır, sonuçları büyütmek için test tekrar ayarlanmaz.
Deney manifesti: veri/etiket sürümü ve hash, izin kaydı, split/seed, commit, runtime/lock hash, extractor/rubric/prompt, gerçek model ID, reasoning ayarı, tarih, sağlayıcı bölgesi, token/gecikme/hata kayıtları. Model alias değişebilir; tam yeniden üretim sınırı açıklanır.

## Etiketler

Olgu destekli/desteksiz/kararsız ve hizmet uygun/uygunsuz/yetersiz. İnsan değerlendirici kaynak görür, sistem puanını görmez. Mümkünse iki kişi en az %20yi bağımsız etiketler; uyuşmazlık ve çözümü kaydedilir. Tek kişi varsa bu sınırlılık belirtilir; agent çıktısı bağımsız insan etiketi sayılmaz. Katılımcı çalışması için gerekli kurum izinleri kontrol edilir.

## Karşılaştırmalar

A: sektör/bölge eşlemesi. B: aynı adaylarda deterministik çıkarma+rubric. C: aynı adaylarda kurallar+AI çıkarma+aynı rubric. C için canlı aday GPT-6 Luna; Gemini deney/fallback kapsamı dışıdır (ADR0020). B ve C aynı adaylar ve aynı rubric ile karşılaştırılır; çok sağlayıcı kullanmak şart değildir. M1de C için fixture kullanımı gerçek AI ölçümü sayılmaz; M2 canlı deney yapılmadan RQ2 yanıtlandı denmez. Taslak: genel teklif şablonu vs kanıtlı taslak; isimler/gösterim sırası körlenir. Keşif etkisi, sıralama etkisinden ayrı raporlanır.

## Ölçüler ve teknik kapı

- precision@10: ilk 10daki uygun / 10; 10dan az sonuçta precision@returned ve fill-rate ayrıca, eksik sonuçları gizleme.
- Olgu precision/recall, abstention ve kapsama; çekimser kalarak kaliteyi yapay yükseltme.
- İnsan denetiminde gösterilen iddiaların destek oranı hedef >=95%; her iddianın referans taşıması %100. Bu hedefler henüz sağlanmadı.
- Tutulan testte relevance precision@10 hedef >=0.60; bloklayan uydurma alım niyeti/gelir iddiası 0 tolerans. Küçük örneklemde kesin pazar doğruluğu iddiası yok.
- p50/p95 uçtan uca ve şirket başı gecikme; provider retry/fail dahil gider; seçilen aday başına maliyet.
- Draft destek oranı, anlam değiştirici kullanıcı düzenlemesi, tercih ve kopyalama. Kopyalama gönderim/satış değildir.
- RQ3 için eşleştirilmiş farklı aday setleri ve karşı dengelenmiş sıra; süre, seçim ve 14 günlük gerçek ikinci kullanım.

Sayım/payda ve mümkünse bootstrap/Wilson aralıklarıyla belirsizlik raporla. Ham kişisel veri Git'e girmez. Başarısız deney de saklanır. Sonradan değişen metrik/threshold yeni protokol sürümüyle açıklanır. M3 ticari kapısı [validation-plan](../product/validation-plan.md) içindedir.

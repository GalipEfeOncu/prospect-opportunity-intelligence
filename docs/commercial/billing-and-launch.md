# Ücretli ürüne geçiş

2026-10-05. Şirket yok; şu anda tahsilat yapılmayacak. Bu mühendislik/sağlayıcı araştırmasıdır; kişiye özel vergi görüşü değildir. [Kaynaklar ve doğrulama sınırları](../research/implementation-decisions-2026-10-05.md).

## Karar

Önce ücretsiz sentetik demo ve davetli doğrulama. Ürün içi kullanım haklarını ödeme sağlayıcısından bağımsız kur. M4 için **Lemon Squeezy ilk başvuru adayı**, Paddle alternatif. Türkiye payout desteği var diye kişisel hesabın ve ürünün kabulünü garanti etme. Başvuru/KYC belgeleri kullanıcı tarafından güvenli sağlayıcı ekranında yapılır; repoda saklanmaz.

MoR satış tarafında bazı vergi/ödeme işlemlerini üstlenebilir; Türkiye'deki gelir, belge ve mükellefiyet durumunu kendiliğinden çözmez. Muhasebeciye faaliyet açıklaması: abonelik veya analiz paketiyle şirket web kaynaklarını inceleyen SaaS; olası yabancı MoR payout; müşteri ülkeleri; düzenli gelir modeli. İstisna uygunluğu, şahıs işletmesi gerekliliği, belge/kur/fatura ve banka akışı sorulur. GİB arama özetinden muafiyet kararı çıkarılmadı.

iyzico Link şirket olmadan kullanılabilen bir seçenek olarak belgeleniyor; fakat gömülü SaaS aboneliği, API veya bu hizmetin kabulü aynı şey değil. Yerel düzenli abonelik için şirket/sağlayıcı koşulları sonra değerlendirilir.

## Ürün paketleme hipotezi

Deneme tüm akışı göstermeli: teklif, araştırma, kanıt, birkaç taslak. Ücret esas olarak analiz kapasitesi ve tekrarlı iş değerine dayanır. İlk plan tek ücretli paket; karmaşık 4–5 tier yok. Fiyat henüz belirlenmedi. Değişken gider + sabit gider payı + komisyon/refund/kur/vergi etkisi + ödeme isteği birlikte ölçülür. İstenilen yüksek uygunluk sonucu garanti edilmez.

## Teknik ödeme sözleşmesi (M4)

Hosted checkout; fiyat/plan ID sunucuda allowlist. Browser başarı ekranı hak vermez. Raw body üzerinden webhook imza doğrulama, provider event ID unique, replay/out-of-order handling, gerektiğinde provider APIden mevcut durum uzlaştırma. Minimal event metadata; kart verisi saklama yok.

Durumlar: trial → active → past_due → canceled/expired. İptal normalde ödenmiş dönem sonundaki hakkı bitirir; refund/chargeback için açık entitlement politikası gerekir. Yeni dönem quota sıfırlama tek idempotent işlem. Test/live key/event/environment karışımı reddedilir. Dönem ve reset anı UTCde saklanır, UI yerel saat gösterir. Düşürme/iptal kayıtları silmez; retention politikası geçerli.

## Canlı geçiş kanıtı

Satıcı+ürün kabulü; bankaya payout uygunluğu; vergi/belge kararı; fiyat/iadeler/iptal metni; sandbox ödeme/çift event/geç event/refund/cancel testleri; gelir-gider uzlaştırması; destek ve ticari host planı; explicit production/tahsilat yetkisi. Henüz hiçbiri tamamlandı sayılmaz.

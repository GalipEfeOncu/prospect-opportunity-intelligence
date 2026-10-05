# Kaynak kaydı ve açılma koşulları

Üretim için onaylı canlı kaynak yok. Seçilen aday, kabul edilmiş lisans demek değildir. Güncel kanıt: [araştırma](../research/implementation-decisions-2026-10-05.md).

## Kaynaklar

- **SYNTHETIC / açık:** ekipçe yazılan `.example` HTML/arama fixtures; demo ve deterministik test. Gerçek şirket/kişi yok, yeniden dağıtım sahibi proje.
- **USER-DOMAINS / M2 koşullu:** domain/name; URL güvenliği ve kullanıcı beyanı dışında hedef site şartları da kontrol edilir. CSV formülleri/kişisel sütunlar reddedilir.
- **PUBLIC-SITE / M2 koşullu:** yalnız izinli/uygun halka açık sayfalar. Kaynak bazında robots, şartlar, hız, alan ve retention kaydı. Robots izni tek başına lisans değildir.
- **BRAVE / kapalı:** discovery aday sağlayıcı. URL/snippet/query sonucu dahil gerekli saklama/gösterim hakkı yazılı doğrulanmalı; hash tutmak da kendiliğinden muafiyet değil. Hiçbir search API sonucu doğrudan gerçek eksiklik kanıtı değildir.
- **MAPS / seçilmedi:** kalıcı dizin/export yolu varsayılmayacak.
- **APIFY / sonraki araştırma:** actor ve alt kaynak hakları ayrı; proxy/captcha bypass yolu değil.
- **LICENSED-DIRECTORY / açık karar:** websitesiz firma grubu için gelecekte uygun lisanslı veri; anlaşma/kalite örneği yok.
- **CONTACT/SOCIAL / kapsam dışı:** email/telefon kişi zenginleştirme ve sosyal kazıma yok.

## Her yeni kaynağın kayıt şablonu

ID/owner, amaç, endpoint/domain kapsamı, alanlar, belge URL+erişim tarihi, şart sürümü, commercial-use/storage/display/export hakları, attribution, TTL, rate limit, bölge/processor, kişisel veri, deletion yolu, bütçe, kill flag, reviewer ve next_review_at. Eksik alan `unknown`; canlı adapter fail closed.

## Kontrollü toplama

Domain canonicalize → entity match → source policy → robots → güvenli bağlantı → byte/time/page limit → inert parse → minimum observation. İsteklerde tanımlanabilir user-agent; 429/Retry-After, 403 ve robots deniala saygı. Login/paywall/CAPTCHA aşma ve proxy rotation yok.

Redirect her adımında IP/DNS/port kontrolü; browser alt kaynakları da egress sınırında. Kişisel iletişim değerini saklamak yerine gerekiyorsa yalnız “iletişim yolu gözlendi” olgusu. Site bulunamadı = domain belirsiz; sitesiz şirket sayısı olarak yayınlama.

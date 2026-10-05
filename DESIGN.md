# Tasarım yönü — uygulama öncesi

**Durum: tasarım şartnamesi; çalışan tasarım sistemi veya görsel QA sonucu değildir.** Görsel sistemin uygulaması M1de yapılır. İşlev ve ekran planı: [experience-spec](docs/design/experience-spec.md). Ürün doğrusu: [PRODUCT](PRODUCT.md).

## Yön

Sakin araştırma masası: firma listesi ve izlenebilir kanıt merkezde. Ayırt edici etkileşim, bir puan gerekçesine tıklayınca yan panelde tam ilgili kanıtın açılması. Kullanıcı “bu sayı nereden geldi?” sorusuna sayfadan ayrılmadan cevap alır.

## Başlangıç tokenları

Bunlar uygulamada kontrast/okunabilirlik kontrolüyle doğrulanacak tasarım kararlarıdır.
- Açık: canvas `#F5F6F7`, surface `#FFFFFF`, text `#17212B`, muted `#526171`, border `#D6DDE3`, accent `#0F655B`, accent-soft `#E5F2EE`, danger `#A12834`, warning `#825800`.
- Koyu: canvas `#11171D`, surface `#19232C`, text `#EAF0F5`, muted `#AEBCC8`, border `#3B4B59`, accent `#8AD4C2`, accent-soft `#203C36`, danger `#FFABB4`, warning `#E7C77F`.
- Tipografi: sistem sans-serif; Türkçe karakterler zorunlu. Başlık 24–28, bölüm 18, body 15–16, metadata en az 12px. Sayılarda tabular-nums. 400/500/600 ağırlık; tüm başlıklar uppercase değil.
- Boşluk: 4/8/12/16/24/32/48px. Radius: input 6, panel 8, küçük etiket 4px. Kart yığını, her yerde pill ve aşırı yuvarlaklık yok.
- Hareket: 120–180ms durum/odak geçişi; reduced-motion uyumu. Süs amaçlı arka plan animasyonu yok.

## Kullanım

Accent eylem/aktif seçim içindir; her puanı yeşil rozet yapma. Puan metin+sınırlı görsel, coverage ayrı. Tema semantik tokenlarla değişir; hardcoded sayfa renkleri yok. Tema/dil Hesap → Ayarlar → Görünüm ve Dil bölümünde.

Masaüstünde sol gezinme, merkezde satırlı firma listesi, sağda seçili kanıt paneli. Mobilde liste ve kanıt ayrı görünüm; geri dönüş filtre ve seçimleri korur. Özel bileşen örnekleri: FitBreakdown, EvidencePanel, CoverageLabel, ResearchProgress, DraftReview, QuotaSummary.

## Kalite koşulu

Önce sentetik gerçekçi içerikle ana araştırma/kanıt/taslak ekranları. Desktop + 390px, zoom, klavye, uzun firma adı, çok satırlı Türkçe, boş/hata/kısmi durumlar incelenir. Uygulama sonrası token/ekran belgeleri gerçek çıktıyla güncellenir. Şimdi ekran uygulanmış gibi screenshot/QA raporu üretilmez.

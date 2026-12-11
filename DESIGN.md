# Tasarım yönü

B4'te çalışma alanı, teklif ve araştırma formları ile ayrı Ayarlar bu tokenları kullanır. Sonuç, kanıt ve taslak ekranlarının planı [ekran şartnamesinde](docs/design/experience-spec.md) yer alır. [Ürün kapsamı](PRODUCT.md)

## Yön

Sakin araştırma masası: firma listesi ve izlenebilir kanıt merkezde. Ayırt edici etkileşim, bir puan gerekçesine tıklayınca yan panelde tam ilgili kanıtın açılması. Kullanıcı “bu sayı nereden geldi?” sorusuna sayfadan ayrılmadan cevap alır.

Araştırma geçmişi satırlıdır. Teklif adı ve kullanılan sürüm aynı hücrede görünür. Bölge, tarih ve durum masaüstünde hizalı sütunlarda, dar ekranda aynı kaydın alt satırında okunur. Aksan rengi birincil eylem, seçim ve odak için kullanılır. [Prospect UI becerisi](.agents/skills/prospect-ui/SKILL.md)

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

B4'ün [tarayıcı testi](apps/web/tests/demo.spec.ts) masaüstü ve 390 pikselde Türkçe teklif ve araştırma akışını, form hatasını ve klavye odağını denetler. Sonuç, kanıt ve taslak eklendiğinde aynı ekran ölçülerinde boş, kısmi ve hata durumları da sınanır.

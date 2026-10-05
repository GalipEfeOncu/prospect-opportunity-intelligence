# 2026-10-05 — Ürünü geliştirilebilir parçalara ayırmak

Durum: tasarlandı; belge denetimi uygulandı. Uygulama henüz yazılmadı.

## Bugün ne yaptık?

Teklif→firma keşfi→kanıt→uygunluk→taslak yolunu tanımladık. Öğrenme demosunu satış doğrulamasından ayırdık. Teknoloji, veri, ödeme, ekran ve akademik dosyaları aynı plana bağladık.

## Üç temel kavram

**ADR**, teknik seçimimizin gerekçesini kaydeder. Örneğin PostgreSQL seçtik çünkü şirket, kanıt ve kullanıcı ilişkilerini kurallarla saklamak istiyoruz. Seçilmiş olmak kurulduğu anlamına gelmez.
**Scraping**, sayfayı programla okuyup gereken alanı ayırmaktır. Biz randevu yönlendirmesi gibi halka açık olguları çıkarmayı planlıyoruz. Sayfa okunamazsa “sistemi yok” demeyeceğiz. Henüz gerçek site taramadık.
**Grounding**, AI cümlesini somut kaynağa bağlamaktır. Taslakta “telefonla randevu yönlendiriyorsunuz” yazıyorsa bunu destekleyen sayfa bulunmalı. Biçimi doğru JSON tek başına doğru bilgi değildir.

## Verinin yolu

Teklif ve pazar → kaynak hakkı kontrolü → adaylar → sayfa olguları → doğrulama → sabit kurallarla puan → insan seçimi → taslak. Bütçe ve kullanıcı yetkisi bütün adımları sınırlar.

## Nasıl kontrol ettik?

`node scripts/check-docs.mjs` belge yolları, ADR bölümleri ve runtime pinlerini kontrol eder. Bu scriptin geçmesi uygulamanın çalıştığını veya AIın doğru sonuç verdiğini kanıtlamaz. Exact sonuçlar [kontrol notunda](../../engineering/reviews/2026-10-05-foundation.md).

## Sunumda anlatabileceğin şey

“Projem satış olasılığı tahmin etmiyor; belirli hizmete uygunluk için doğrulanabilir gözlemler sunmayı amaçlıyor. Sayısal puan açıklanabilir kurallardan, yazılı taslak ise seçilmiş kanıtlardan oluşacak. Bugün geliştirme ve deney planını tamamladık; başarı ölçümleri henüz yok.”

Düşünme sorusu (zorunlu değil): Bir sitede randevu linki bulamamak neden o işletmede randevu sistemi olmadığı anlamına gelmez?

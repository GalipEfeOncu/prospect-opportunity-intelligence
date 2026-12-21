# Akışlar ve durumlar

## A — Teklife uygun firma bul

1. Teklif: ne yapıyor, hedef kim, ön koşul/hariç durum ne? Desteklenen şablona eşle, kullanıcı onaylasın.
2. Pazar: sektör/bölge, hedef sonuç sayısı ve minimum uygunluk. Ön izleme araştırma sınırını gösterir; sonuç garantisi vermez.
3. Keşif: sınırlı query planı → aday URLler → firma/domain eşleşmesi → tekrarları kaldır. Kaynak hakkı yoksa başlatma, manuel giriş alternatifini göster.
4. Analiz: izinli sayfalar → gözlemler → doğrulama → kural puanı. Başarılı firmalar diğerleri tamamlanmadan görülebilir.
5. İnceleme: puan gerekçesi, olgu/çıkarım/bilinmeyen, kaynak ve tarih. “Uygun değil” nedeni ile geri bildirim.
6. Taslak: seçili şirketler → dil/ton/CTA → oluştur → kanıtlarla yan yana düzenle → kopyala/export. Gönder butonu yok.

## B — Pazardaki hizmet fırsatları (M5)

Önce pazar sınırı ve satıcının sunabildiği desteklenen hizmetler. Sabit örneklem oluştur; her hizmet için gözlemlenebilir sinyalleri değerlendir. Raporda seçilme yöntemi, toplam aday, analiz edilebilenler, bilinmeyenler, tarih ve maliyet bulunur. “İncelenen 50 firmanın...” biçimi; tüm pazara genelleme yok. Farklı rubric puan ortalamasından “en çok satılan ürün” çıkarma.

Web sitesi olmayan firma araştırması ayrıca lisanslı işletme kaynağı ister. Arama sonucunda domain eşleşmemesi `website_unresolved`; `website_absent` değil. İlk sürüm bu grubu güvenle kapsadığını iddia etmez.

## İş durumu

`queued → discovering → analyzing → completed | partial | failed | canceled`. Manuel girdi discoveryyi atlar. Görev gecikmesinde `delayed` reason gösterilir, sahte yüzde ilerleme yok. İptal yeni maliyetli adımı durdurur; uçuşta olan sağlayıcı çağrısı anında iptal edilemeyebilir.

B5 bu durumları yerel örnek keşif için uygular. Hedef karşılanmazsa değerlendirilmiş adaylar kısmi sonuç olarak görünür. Bölgeye ait örnek bulunmadığında sıfır analizle tamamlanır. Kayıt yayınlanmadan gerçekleşen iptal, ayrılan hakkı serbest bırakır. [ADR 0028](../architecture/adr/0028-local-fixture-research-worker.md)
Silme `deletion_requested` tombstone oluşturur, işleri iptal eder; worker her yazma öncesi tombstone/lease kontrol eder. Retry terminal sonucu değiştirmek yerine yeni attempt kaydı açar, aynı işin yayınını çoğaltmaz.

## Mail kalitesi

Kısa konu, gerçek gözlem, teklif bağlantısı, koşullu fayda, tek düşük eforlu CTA. Hakaret, korkutma, “siteniz berbat”, uydurma kazanç veya sahte referans yok. Her firma için neden yazıldığı farklı olmalı; kaynak yetmiyorsa genel taslak açıkça etiketlenir veya üretim reddedilir. Alıcı kişisel adresleri toplanmaz.

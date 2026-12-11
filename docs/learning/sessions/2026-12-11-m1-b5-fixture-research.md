# 2026-12-11 — M1 B5 örnek araştırma ve kanıt

## Ne değişti?

Yerel işleyici sıradaki araştırmayı çalıştırıyor. Sonuç ekranı adayları, uygunluğu, ayrı kanıt kapsamını ve her kural için kaynak gözlemini gösteriyor. [ADR 0028](../../architecture/adr/0028-local-fixture-research-worker.md)

## Yeni kavram

Geçici iş sahipliği, sıradan işi alan işleyiciye belirli süre için yayın hakkı verir. Süresi dolan veya iptal edilen sahiplik artık sonuç yazamaz. Kanıt izi ise bir katkının hangi kayıtla desteklendiğini gösterir.

## Veri nasıl akıyor?

Araştırma isteği → PostgreSQL iş kuyruğu → Elazığ'a ait sentetik gözlemler → B2 puanlayıcısı → aday, kanıt ve kota kaydının birlikte kesinleşmesi. Örnek adayda iki 404 gözlemi 25 puanlık katkının dayanağıdır.

## Neden böyle?

İş, tarayıcı açık kalmadan ilerler. Sonuçlar ve kullanılan hak tek işlemde kesinleşir. İncelenen örnek kaynağa ulaşılamadığında puan ve kota tüketimi oluşturulmaz. Gözlemde URL, örnek kontrol tarihi ve kapsam saklanır.

## Nasıl kontrol edildi?

- Donmuş kurulum, 12 domain ve dört web birim testi, lint, tip ve derleme geçti.
- Geçici veri tabanı testi iptal, eski sahiplik, boş keşif, tekil yayın, kota ve başka çalışma alanından erişim engelini doğruladı.
- Masaüstü ve 390 piksel Chromium testleri B5 sonucunu, kanıta klavyeyle geçişi, kısmi ve boş sonuçları ve kota reddini doğruladı. Mobil koyu temadaki kanıt görünümü ayrıca incelendi.
- Yerel demoda Elazığ için bir araştırma oluşturuldu. Üç aday kaydedildi. İki aday değerlendirildi ve iki hak kullanıldı, üçüncü adayın örnek kaynağı erişilemedi.

## Kalan kapsam

B6'da kayıtlı kanıttan taslak üretimi, dışa aktarma ve silme ele alınacak.

## Sunumda anlatabilirsin

“Uygunluk puanı ile kanıt kapsamı ayrı gösteriliyor. Puan katkısına basınca bu katkıyı doğuran gözlemi görebiliyorum.”

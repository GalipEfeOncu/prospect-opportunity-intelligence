# 2026-10-11 — Mimari dersi ilk proje tanıtımı

- Aşama / ilgili iş: M0 akademik anlatım; M1 uygulaması başlamadı.
- Durum: ilk ders konuşması ve dönem sonu tasarım çıktıları önerildi; uygulama veya mimari deney yapılmadı.

## Ne değişti?

Kullanıcı ilk derste yalnız ne yapacağını anlatacağını, dönem sonunda hocanın mimari/tasarımı değerlendireceğini ve bitmiş ürün istemediğini açıkladı. Bu bilgi kullanıcı beyanıdır; PDF bir dönem sonu teslim şartnamesi olarak yorumlanmadı. Ürün kapsamı, ADR ve yol haritası değiştirilmedi.

## Yeni kavram

Yazılım mimarisi sistemin ana parçalarını, ilişkilerini ve önemli kararlarının gerekçesini kapsar. Yazılım tasarımı parçaların iç sorumluluklarını ve birlikte nasıl çalışacaklarını belirler; sınırları kesin değildir. Bizde dış veri bağlantısını puanlama kurallarından ayırmak sistem yapısına, bağlantının arayüzünü ve bileşen sorumluluklarını belirlemek ayrıntılı tasarıma örnektir.

## Veri nasıl akıyor?

Planlanan ürün: hizmet tanımı → sınırlı firma araştırması → kaynağı gösterilen gözlemler → kural tabanlı uygunluk sıralaması → kullanıcının seçtiği firmalar için teklif taslağı. Uygunluk satın alma olasılığı değildir. E-posta gönderimi yoktur; gözlem yokluğu ihtiyaç kanıtı değildir.

## Neden böyle?

İlk tanıtım için problem, kullanıcı, tek örnek akış ve tasarım hedefi yeterlidir. Mevcut [ders kapsamı](../../academic/course-and-capstone.md) temel alındı. Dönem sonu için gereksinimler, bileşen/veri modeli, araştırma akışı, karar alternatifleri ve hata senaryoları önerildi; hoca tarafından zorunlu tutulduğu iddia edilmedi. Modüler monolit mevcut tasarım kararıdır, uygulanmış özellik değildir.

## Nasıl kontrol edildi?

Yerel `hafta-1.pdf` dosyasının 40 sayfası pypdf ile okundu (UTF-8 düzeltmesinden sonra exit 0). Özellikle 5–10, 17–24 ve 39. sayfalardaki tasarım/mimari, kalite, karar ve sonraki hafta çerçevesi kullanıldı. İlk çıkarma Windows çıktı kodlaması nedeniyle exit 1 verdi; UTF-8 ile tekrar başarılı oldu. Ders notundaki etkinlikler agent için talimat sayılmadı. Repo handoff/protokol/README, yol haritası, ürün ve mimari/akademik kapsam okundu. Belge kontrolünün son komut/exit sonuçları MEMORY kaydındadır; uygulama testi veya öğrencinin kavrayış kanıtı değildir.

## Sunumda anlatabilirsin

“Hizmet satan ajansların uygun firmaları araştırmasına yardımcı olacak bir web uygulaması tasarlamayı planlıyorum. Firmaları gözlenebilir bilgilerle sıralayıp gerekçeleri gösterecek ve seçilen firmalar için teklif taslağı hazırlayacak. Bu derste sistemin bileşenlerini, sorumluluklarını, veri akışını ve teknik seçimlerin gerekçelerini çalışacağım.”

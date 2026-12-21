# ADR 0025: Teklif sürümü ve puanlama girdileri

- Status: accepted
- Date: 2026-12-11
- Owner: proje yürütücüsü
- Scope: M1 B2 domain sözleşmesi. [ADR 0013](0013-evidence-scoring-contract.md) ve [puanlama rubriğini](../../product/scoring.md) somutlaştırır.

## Context

Puan kuralları aynı kanıtlarla tekrar çalıştırılabilmeli. Teklif düzenlemesi geçmiş değerlendirmeyi değiştirmemeli. Kaynağı veya kapsamı belirsiz gözlemden eksiklik iddiası doğmamalı.

## Options considered

- Ham sayfa içeriğini puanlama sırasında yorumla. Kaynak ziyaretini, olgu çıkarımını ve puanlamayı aynı işleme bağlar.
- Sağlayıcının veya modelin ürettiği toplam puanı kaydet. Sonucu tek tek gözlemlerle tekrar üretmek güçleşir.
- Doğrulanabilir, yapılandırılmış gözlemleri ve değerlendirme zamanını saf bir TypeScript fonksiyonuna ver. Çıkarımın sonucu denetlenebilir, puanlama ağ ve saatten bağımsız kalır.

## Decision

Domain, değişmez teklif anlık görüntüsünü, aday eşleşmesini, gözlem kaynağını ve kural dökümünü tiplerle tarif eder. Teklif sürümü onaylanan alanları kopyalar. Normalleştirilmiş sektör, bölge ve kanal anahtarlarını kullanır. Ekran ve ilerideki adaptör bu anahtarları anlaşılır etiketlere eşleyebilir. Değerlendirme zamanı çağıran tarafından verilir.

Puan ve kapsam 100 ağırlık üzerinden ayrı hesaplanır. Açık karşı gözlem kapsamı artırabilir. Bulunamayan, çelişen, düşük güvenli, izin kapsamı doğrulanmamış veya süresi geçmiş gözlem puan ve kapsam kazandırmaz. Arama özeti keşif girdisi olarak kalır. Yalnız seçili adayın kaynak kimliği, URL'si, gözlem zamanı, yöntem ve sürümü, güven gerekçesi, kontrol kapsamı ve doğrulama referansı olan gözlemi kullanılır. Açık bağlantı sorunu ve eşdeğer çözüm için herkese açık, yan etkisiz GET bulgusu gerekir.

Güncel eşdeğer çözüm, talep yolu eksikliği katkısını engeller ve adayın eşik listesine girmesini önler. Güvenilir eşdeğer çözüm kaydı çelişkili veya eskimişse tekrar inceleme gerekir. Kimlik eşleşmesi belirsiz ya da açık teklif dışlama koşulu geçerli olduğunda aday listeye alınmaz. Katkılar tekilleştirilir ve gözlem kimlikleriyle döner. Ağırlıklar [ürün sözleşmesinde](../../product/scoring.md) yazıldığı gibi kalır.

## Consequences

Bir puanın kaynağı, hangi kuralların değerlendirilebildiği ve adayın listeye uygunluğu ayrı okunur. Canlı çıkarım, kaynak izinlerini doğrulayan entegrasyon, API ve kalıcı kayıt kendi aşamalarında uygulanır. Saf paket yeni çalışma zamanı bağımlılığı gerektirmez.

## Rollback

Paket ve testler birlikte geri alınabilir. Rubrik yayımlandığında eski run tarafından kullanılan sürüm korunur. B2 kalıcı veri değişikliği içermez.

## Revisit trigger

Gerçek etiketli vaka analizi, yeni teklif ailesi, yanlış eşdeğer çözüm kararı ya da API/SQL eşlemesinin kontratı değiştirme ihtiyacı.

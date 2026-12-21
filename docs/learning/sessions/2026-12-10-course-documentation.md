# 2026-12-10 — Ders slaytlarından proje belge planı

- Aşama / ilgili iş: M0 akademik hazırlık. M1 B1 geliştirme iş sırasındaki ilk adım.
- Durum: Ders eşleştirmesi ve belge planı hazırlandı. UML çizimleri, uygulama ve doğrulama sonuçları henüz plan aşamasında.

## Ne değişti?

[Ders ve bitirme kapsamı](../../academic/course-and-capstone.md) belgesinin ders bölümüne beş PDF'nin sayfa referansları, mevcut ve planlanan belgeler, önerilen `UC-01` ve üç örnek kalite kontrolü eklendi. [AI katkı kaydı](../../academic/ai-contribution-log.md) belge incelemesini kaydediyor.

## Yeni kavram

İzlenebilirlik, bir gereksinimi ilgili tasarım kararına ve onu doğrulayacak teste bağlamaktır. Örneğin aynı isteğin ikinci kez kota tüketmemesi [arka plan işi kararına](../../architecture/adr/0004-background-jobs.md) ve tekrar isteği testine bağlanır. UML ve tasarım ilkeleri [sözlükte](../glossary.md) bulunmaktadır.

## Veri nasıl akıyor?

Önerilen `UC-01` önce teklifi ve kriterleri alır. Sunucu yetkiyi, giriş verisini ve kotayı değerlendirir. Yeni araştırma kabul edilirse iş kimliği döner. Arka plan görevi daha sonra keşif ve puanlamayı yürütür. Aynı senaryonun hedefi Use Case'te, nesne ve sözleşmeleri Class diyagramında, çağrı sırası Sequence diyagramında gösterilecek. [API sözleşmesi](../../api/contract.md)

## Neden böyle?

Üç UML görünümü tek senaryoda buluşunca kavramlar ve görevler aynı isimlerle karşılaştırılabilir. Önce ayrı belgelerde tüm ürünü modellemek daha çok bakım yükü getirir. Mevcut ADR'ler kararın gerekçesini, ders rehberi bu kararın anlatımdaki yerini korur. [ADR dizini](../../architecture/adr/README.md)

## Nasıl kontrol edildi?

- Beş PDF'nin 240 sayfası geçici PyMuPDF aracıyla çıkarıldı ve sayfa görselleri incelendi. Çıkarma ve görsel üretim çıkış kodu 0. 2A s. 41, 2B s. 31 ve 3. hafta s. 39'daki teslim örnekleri ilgili laboratuvar ve ödeve ait.
- `node scripts/check-docs.mjs` ve `git diff --check` çıkış kodu 0. Windows belge aracı ADR'leri taramadığı için 21 numaralı kayıt ayrı biçim ve dizin kontrolünden geçti. Planlanan uygulama akışı ve testler henüz çalıştırılamaz.

## Sunumda anlatabilirsin

“Firma araştırması başlatmayı kullanıcı hedefi, sınıf sorumlulukları ve zaman sıralı çağrılarla anlatacağız. Uzun işi arka plana alma kararını ADR'de gerekçelendirip aynı isteğin yalnız bir kez kota tüketmesini testle göstereceğiz.”

# 2026-12-10 — Prospect proje incelemesi

- Aşama / ilgili iş: M0 belgelerini ve mevcut dosyaları inceleme. M1 B1 sırada.
- Durum: Ürün ve mimari tasarlandı. Uygulama klasörlerinde README ve paket tanımları var. Bu oturumda belge ve depo incelemesi doğrulandı.

## Ne değişti?

[Oturum hafızasına](../../../MEMORY.md) mevcut durum ve doğrulama sınırı eklendi. [Ürün kapsamı](../../product/mvp.md) ve [uygulama sırası](../../product/implementation-backlog.md) üzerinden sade bir proje anlatımı hazırlandı.

## Yeni kavram

Kanıt izi, bir gözlemin hangi sayfadan, ne zaman ve hangi yöntemle elde edildiğini gösterir. Prospect tasarımında puanın gerekçesi ilgili gözleme bağlanır. Kavram [teknik sözlükte](../glossary.md) kayıtlıdır.

## Veri nasıl akıyor?

Planlanan akış hizmet teklifi ve hedef bölgeyle başlar. Sınırlı firma keşfini kaynak sayfadaki gözlem, kural tabanlı uygunluk puanı ve kanıt kapsamı izler. Kullanıcı seçtiği firmalar için düzenlenebilir taslak alır. Yerel demoda firma ve sayfalar sentetik örneklerden gelir. [Sistem tasarımı](../../architecture/system-design.md)

## Neden böyle?

Sabit puan kuralları aynı kanıttan aynı sonucu üretir. Kullanıcı puana hangi gözlemin katkı verdiğini görebilir. Kural ağırlıklarının gerçek aday seçiminde işe yarayıp yaramadığı ayrı bir deney sorusudur. [Kanıt ve puan kararı](../../architecture/adr/0013-evidence-scoring-contract.md)

## Nasıl kontrol edildi?

- `git status --short --branch` çıkış kodu 0. Önceden var olan yerel değişiklikler görüldü. `Get-ChildItem -Recurse -File -Force -LiteralPath apps,packages` ile içerik listelendi ve bu kontrolü içeren komut 0 ile sonlandı.
- `node scripts/check-docs.mjs` çıkış kodu 0. Windows yol ayırıcıları nedeniyle sayaç 0 ADR gösterdi. Ayrı PowerShell kontrolü 21 numaralı kayıtta dizin bağlantısı, kimlik benzersizliği, durum ve zorunlu bölümleri kontrol edip 0 ile sonlandı.
- `git diff --check` çıkış kodu 0. Çalışan uygulama ve SQL migration bulunmadığı için uygulama testi, derleme ve ekran kontrolü yapılmadı.

## Sunumda anlatabilirsin

Prospect, bir ajansın sunduğu hizmetle eşleşebilecek firmaları araştırmak ve her öneriyi kaynağıyla açıklamak için tasarlanıyor. İlk çalışan gösterimin kapsamı, örnek firmalarla tekliften taslağa ve silmeye kadar olan akışı internet kapalıyken tamamlamak. [M1 kapanış koşulları](../../architecture/execution-profiles.md#m1-kapanış-kanıtı)

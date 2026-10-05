# GitHub çalışma düzeni

Karar: [ADR0019](../architecture/adr/0019-github-private-source-ci.md). Hedef depo: [GalipEfeOncu/prospect-opportunity-intelligence](https://github.com/GalipEfeOncu/prospect-opportunity-intelligence), private.

## Günlük akış

1. main güncelken codex/kisa-konu dalını aç; bir kullanıcı sonucunu çöz.
2. İlgili belgeleri/ADR'yi güncelle, değişen kapsamın kontrollerini çalıştır.
3. git diff ve staged dosyaları gözden geçir; secret, gerçek müşteri verisi ve yerel çıktı ekleme.
4. Commit oluştur ve dalı push et. PR şablonuna sonuç, doğrulama ve sınırları yaz.
5. CI sonucunu incele; tek geliştirici kendi incelemesini yapabilir, bağımsız insan incelemesi yapıldı denmez. Squash ile main'e birleştir.

İlk aktarım boş main üzerine başlangıç commitidir. GitHub'a push, web uygulamasını internette yayına almak değildir. Şu an deployment workflowu ve çalışan uygulama yok.

## Otomatik kontrol

[Workflow](../../.github/workflows/docs.yml): push/main, pull request ve elle çalıştırma. Document checks işi Node sözdizimi ve belge bağlantısı/ADR/pin denetimini yapar. Secret kullanmaz, salt okunur tokenla çalışır. App test/build, harici URL kontrolü veya güvenlik sertifikasyonu değildir. Çalışma başına 5 dakika sınırı, aynı ref için concurrency iptali; plan kotası biterse ücretli kullanım açmak yerine değerlendir.

## Doğrulanan hesap durumu

Kurulum devam ediyor; repo ayarları ve CI sonucu tamamlandığında aşağıya kaydedilecek. Plan yükseltme, ücretli güvenlik ürünü, public yayın veya canlı uygulama deploymentı bu kapsamda yok.

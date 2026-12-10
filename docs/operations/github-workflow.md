# GitHub çalışma düzeni

Karar: [ADR0019](../architecture/adr/0019-github-private-source-ci.md). Hedef depo: [GalipEfeOncu/prospect-opportunity-intelligence](https://github.com/GalipEfeOncu/prospect-opportunity-intelligence), private.

## Günlük akış

1. main güncelken codex/kisa-konu dalını aç; bir kullanıcı sonucunu çöz.
2. İlgili belgeleri/ADR'yi güncelle, değişen kapsamın kontrollerini çalıştır.
3. git diff ve staged dosyaları gözden geçir; secret, gerçek müşteri verisi ve yerel çıktı ekleme.
4. Doğrulanan işleri tek amaçlı küçük commit'ler halinde kaydet ve çalışma dalına gönder. İş birden fazla commit sürerse ilk doğrulanan parçayı aynı dala erken gönderebilirsin. Uzak dalın commit'ini kontrol et.
5. Taslak PR'da sonucu, doğrulamayı ve sınırları yaz. Mimari veya davranış değişikliklerinde ilgili [tasarım ve test belgelerine](../design/README.md) bağlantı ver. CI sonucunu son commit üzerinde incele. İnceleme tamamlandığında PR mevcut squash düzeniyle main'e girer.

İlk aktarım boş main üzerine başlangıç commitidir. GitHub'a push, web uygulamasını internette yayına almak değildir. Şu an deployment workflowu ve çalışan uygulama yok.

## Otomatik kontrol

[Workflow](../../.github/workflows/docs.yml): push/main, pull request ve elle çalıştırma. Document checks işi Node sözdizimi ve belge bağlantısı/ADR/pin denetimini yapar. Secret kullanmaz, salt okunur tokenla çalışır. App test/build, harici URL kontrolü veya güvenlik sertifikasyonu değildir. Çalışma başına 5 dakika sınırı, aynı ref için concurrency iptali; plan kotası biterse ücretli kullanım açmak yerine değerlendir.

## Doğrulanan hesap durumu

2026-10-05 GitHub API ve uzak Git kontrolü:

- Repo private, varsayılan dal main; origin SSH adresi ayarlı. İlk 99 dosya e7aab9356501a67a6023973a7546b2f7afa34bd8 commitinde aktarıldı; yerel HEAD ile uzak main eşitliği doğrulandı.
- Issues açık; Wiki/Projects kapalı. Yalnız squash merge, birleşen dalı otomatik silme açık.
- Actions açık; varsayılan token yetkisi read, workflowların PR onayı vermesi kapalı. Workflow içindeki actionlar tam SHA ile sabit; hesap genelinde SHA zorunluluğu iddia edilmiyor.
- [İlk push için Repository checks](https://github.com/GalipEfeOncu/prospect-opportunity-intelligence/actions/runs/37328136364) success. Node kurulumu, JS sözdizimi ve Document checks adımları geçti. Bu uygulama testi değildir.
- Branch protection GET isteği HTTP 403 döndürdü: bu private repo için GitHub Pro veya public görünürlük istiyor. Main koruması etkin değil; PR/CI akışı şimdilik ekip kuralı. Plan yükseltilmedi, görünürlük değiştirilmedi. Erteleme: D9.
- Dependabot ilk çalışmasını başarıyla yaptı; checkout v7.0.1 ve setup-node v7.0.0 önerileri #2 ve #1 olarak açık. Major sürüm değerlendirmesi yapılmadan otomatik birleştirme yok; mevcut v6 pinli workflow çalıştı. Bu öneriler runtime uygulama bağımlılığı değildir.

Ücretli güvenlik ürünü, public yayın, canlı uygulama deploymentı veya ücretli Actions bütçesi açılmadı. Sonraki commitlerin sonucu GitHub Actions ekranında kendi HEAD değeriyle kontrol edilir.

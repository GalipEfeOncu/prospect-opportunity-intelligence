# GitHub çalışma düzeni

Karar [ADR 0023'te](../architecture/adr/0023-solo-main-workflow.md) kayıtlıdır. Hedef [özel Prospect deposudur](https://github.com/GalipEfeOncu/prospect-opportunity-intelligence).

## Günlük akış

1. Rutin işe güncel `main` üzerinde başla. Temiz çalışma ağacında `git pull --ff-only` kullan. Ayrı inceleme gereken veya bağımsız ilerleyen iş için `codex/kisa-konu` dalı ve gerektiğinde PR kullan.
2. İlgili belge ve ADR'leri güncelle. Değişen kapsamın kontrollerini çalıştır ve staged farkı incele.
3. Doğrulanmış tek amaçlı değişikliği commit et. Normal `git push origin main` ile gönder. Uzak dal ilerlediyse değişiklikleri inceleyip geçmişi koruyarak uzlaştır.
4. GitHub'daki commit kimliğinin yerel `HEAD` ile aynı olduğunu ve Actions sonucunu doğrula. Geri alma gerektiğinde yeni bir düzeltme veya `git revert` commit'i kullan.

GitHub kaynak kodunu ve doğrulama sonuçlarını saklar. M1 B1 web uygulaması [yerel kurulumla](../../apps/web/README.md) çalışır.

## SSH erişimi

SSH bağlantısında GitHub'ın resmî Ed25519 sunucu parmak izi doğrulanır. Depoya özel anahtar kullanıldığında özel anahtar Windows kullanıcı profilinde, açık anahtar GitHub'da bu deponun Deploy Keys bölümünde durur. `main` push'u için anahtarın yazma izni gerekir. Özel anahtarı Git'e ekleme veya paylaşma. GitHub bu depoya SSH üzerinden erişebiliyorsa `origin` SSH adresine alınır. [GitHub parmak izleri](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/githubs-ssh-key-fingerprints) · [Depo anahtarları](https://docs.github.com/en/authentication/connecting-to-github-with-ssh/managing-deploy-keys#deploy-keys)

2026-12-11 Windows doğrulaması. Port 22 ile ilk `main` push'u tamamlandı. Sonraki bağlantı zaman aşımına uğradığı için `origin`, `ssh://git@ssh.github.com:443/GalipEfeOncu/prospect-opportunity-intelligence.git` adresine alındı. Depo yerelindeki `core.sshCommand` Windows OpenSSH'yi ve yalnız bu depo için ayrılan kimliği seçer. `git ls-remote origin refs/heads/main` bağlantıyı ve depo erişimini doğrular. Özel anahtar, erişim izinleri sınırlandırılmış Windows kullanıcı profilinde parola olmadan saklanır. [GitHub 443 üzerinden SSH](https://docs.github.com/en/authentication/troubleshooting-ssh/using-ssh-over-the-https-port)

## Otomatik kontrol

[Workflow](../../.github/workflows/docs.yml) `main` push'unda, PR'da ve elle çalışır. **Document checks** (5 dakika) Node sözdizimi, bağlantılar, ADR ve sürüm pinlerini doğrular. **Web checks** (12 dakika) sabit sürümlerle temiz kurulum, biçim, lint, tip, birim testleri, derleme ve aynı runner'da geçici yerel Supabase ile Chromium testlerini çalıştırır. Token salt okunurdur ve yerel demo ayarları her çalışmada üretilir. Aynı ref için eski çalışma iptal edilir.

## Doğrulanan hesap durumu

2026-10-05 GitHub API ve uzak Git kontrolü:

- Repo private, varsayılan dal main; origin SSH adresi ayarlı. İlk 99 dosya e7aab9356501a67a6023973a7546b2f7afa34bd8 commitinde aktarıldı; yerel HEAD ile uzak main eşitliği doğrulandı.
- Issues açık; Wiki/Projects kapalı. Yalnız squash merge, birleşen dalı otomatik silme açık.
- Actions açık; varsayılan token yetkisi read, workflowların PR onayı vermesi kapalı. Workflow içindeki actionlar tam SHA ile sabit; hesap genelinde SHA zorunluluğu iddia edilmiyor.
- [İlk push için Repository checks](https://github.com/GalipEfeOncu/prospect-opportunity-intelligence/actions/runs/37328136364) success. Node kurulumu, JS sözdizimi ve Document checks adımları geçti. Bu uygulama testi değildir.
- Branch protection GET isteği HTTP 403 döndürdü. Bu tarihte private depo için main koruması etkin değildi. Plan yükseltilmedi, görünürlük değiştirilmedi. Erteleme D9'da kayıtlıdır.
- Dependabot ilk çalışmasını başarıyla yaptı; checkout v7.0.1 ve setup-node v7.0.0 önerileri #2 ve #1 olarak açık. Major sürüm değerlendirmesi yapılmadan otomatik birleştirme yok; mevcut v6 pinli workflow çalıştı. Bu öneriler runtime uygulama bağımlılığı değildir.

Ücretli güvenlik ürünü, public yayın, canlı uygulama deploymentı veya ücretli Actions bütçesi açılmadı. Sonraki commitlerin sonucu GitHub Actions ekranında kendi HEAD değeriyle kontrol edilir.

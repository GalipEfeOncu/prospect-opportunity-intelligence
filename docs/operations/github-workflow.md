# GitHub çalışma düzeni

Ekip iş akışı [ADR 0029'da](../architecture/adr/0029-team-handoff-review-workflow.md), kaynak görünürlüğü ve dal koruması [ADR 0030'da](../architecture/adr/0030-public-source-and-main-rules.md) kayıtlıdır. [Prospect GitHub deposu](https://github.com/GalipEfeOncu/prospect-opportunity-intelligence)

## Günlük akış

1. `git status --short --branch` ve `git fetch origin` ile başla. Güncel [aktif işi](agent-handoff.md) gerektiğinde `git show origin/main:docs/operations/agent-handoff.md` ile doğrudan oku. Aynı iş için açık PR veya uzak dal varsa onu kullan. Yeni işte temiz çalışma ağacında `main`i `git pull --ff-only` ile güncelle ve karttaki `codex/` dalını aç. Başkasının değişikliklerini sahiplenme ya da silme.
2. İlgili belgeleri güncelle, işi küçük ve tek amaçlı commit'lere böl. Kapsama uygun kontrolleri çalıştır, commit'e girecek farkı `git diff --cached` ile incele. Git'in canlıya ilişkin mevcut yetki sınırları [proje yönergesinde](../../AGENTS.md) kayıtlıdır.
3. Dalı `git push -u origin <dal>` ile gönder. Varsa açık PR'ı güncelle. Yoksa hedefi `main` olan tek taslak PR oluştur ve [PR şablonunu](../../.github/PULL_REQUEST_TEMPLATE.md) doldur. GitHub erişimi PR açmaya yetmiyorsa itilen dalı ve erişim sorununu bildir.
4. `git rev-parse HEAD` ve `git ls-remote origin refs/heads/<dal>` ile dalın yayımlandığını kontrol et. PR'ın güncel commit'indeki **Checks** sonucunu doğrula ve kullanıcıya bağlantı ver. Düzeltme aynı dalda yeni commit olur. Birleştirmeden sonraki geri alma için ekip kararıyla `git revert` kullanılır.

## PR incelemesi

1. **Conversation** sekmesinde iş kimliğini ve kabul ölçütlerini oku. Uygulama değiştiyse yazılan kısa demo adımlarından en önemli olanı deneyebilirsin. [Yerel kurulum](../../apps/web/README.md)
2. **Commits** ve **Files changed** üzerinden değişikliğin kapsamda ve anlaşılır olduğunu kontrol et. Sorun varsa dosya ve satırı belirt. Ajan aynı dalda düzeltme commit'i hazırlayabilir.
3. **Checks** altında **Document checks** ve **Application checks** sonuçlarını kontrol et. Ekip, son commit'leri inceleyip iki kontrol de geçince PR'ı hazır durumuna alabilir ve birleştirebilir. [GitHub PR ve taslak davranışı](https://docs.github.com/en/pull-requests/reference/pull-requests)

“Devam et” iş dalındaki çalışmayı, doğrulamayı ve taslak PR'ı kapsar. Birleştirme ekip kararıdır. Uygulanan dal kurallarını GitHub'da [Rulesets](https://github.com/GalipEfeOncu/prospect-opportunity-intelligence/rules) üzerinden kontrol et. M1 uygulaması yerelde çalışır.

## SSH erişimi

Takım arkadaşı kendi GitHub hesabını ve bağlantı kimliğini kullanır. SSH bağlantısında GitHub'ın resmî Ed25519 sunucu parmak izi doğrulanır. Depoya özel anahtar kullanıldığında özel anahtar Windows kullanıcı profilinde, açık anahtar GitHub'da bu deponun Deploy Keys bölümünde durur. Dal gönderimi için yazma izni gerekir. Özel anahtar bilgisayarda kalır. [GitHub parmak izleri](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/githubs-ssh-key-fingerprints) · [Depo anahtarları](https://docs.github.com/en/authentication/connecting-to-github-with-ssh/managing-deploy-keys#deploy-keys)

2026-12-11 Windows doğrulaması. Port 22 ile ilk `main` push'u tamamlandı. Sonraki bağlantı zaman aşımına uğradığı için `origin`, `ssh://git@ssh.github.com:443/GalipEfeOncu/prospect-opportunity-intelligence.git` adresine alındı. Depo yerelindeki `core.sshCommand` Windows OpenSSH'yi ve yalnız bu depo için ayrılan kimliği seçer. `git ls-remote origin refs/heads/main` bağlantıyı ve depo erişimini doğrular. Özel anahtar, erişim izinleri sınırlandırılmış Windows kullanıcı profilinde parola olmadan saklanır. [GitHub 443 üzerinden SSH](https://docs.github.com/en/authentication/troubleshooting-ssh/using-ssh-over-the-https-port)

## Otomatik kontrol

[Workflow](../../.github/workflows/docs.yml) `main` push'unda, PR'da ve elle çalışır. **Document checks** (5 dakika) Node sözdizimi, bağlantılar, ADR ve sürüm pinlerini doğrular. **Application checks** (12 dakika) temiz kurulum, domain ve web kontrolleri, geçici Supabase üzerinde B3 veri tabanı testleri ve Chromium testlerini çalıştırır. Token salt okunurdur ve yerel demo ayarları her çalışmada üretilir. Aynı ref için eski çalışma iptal edilir.

## Herkese açık depo ayarları

16 Aralık 2026'da depo geçmişi korunarak herkese açıldı. [Protect main](https://github.com/GalipEfeOncu/prospect-opportunity-intelligence/rules/29710531) kuralı `main` için PR, çözülmüş inceleme konuşmaları ve iki başarılı GitHub Actions kontrolü ister. Birleşme squash ile yapılır. Silme ve force push engellenir. Ekip incelemesi birleştirme kararıdır. Bir zorunlu GitHub onayı eşiği, ikinci bir yazma yetkilisi eklendikten sonra yeniden değerlendirilir.

GitHub App tokeni salt okunur ve PR onayı veremez. Harici katkıcıların fork PR'larında Actions çalışması ekip yetkilisinin onayıyla başlar. Secret scanning ve push protection, özel güvenlik bildirimi ve Dependabot uyarıları etkin. [Güvenlik politikası](../../SECURITY.md)

## İlk kurulum kaydı

2026-10-05 GitHub API ve uzak Git kontrolü:

- Repo private, varsayılan dal main; origin SSH adresi ayarlı. İlk 99 dosya e7aab9356501a67a6023973a7546b2f7afa34bd8 commitinde aktarıldı; yerel HEAD ile uzak main eşitliği doğrulandı.
- Issues açık; Wiki/Projects kapalı. Yalnız squash merge, birleşen dalı otomatik silme açık.
- Actions açık; varsayılan token yetkisi read, workflowların PR onayı vermesi kapalı. Workflow içindeki actionlar tam SHA ile sabit; hesap genelinde SHA zorunluluğu iddia edilmiyor.
- [İlk push için Repository checks](https://github.com/GalipEfeOncu/prospect-opportunity-intelligence/actions/runs/37328136364) success. Node kurulumu, JS sözdizimi ve Document checks adımları geçti. Bu uygulama testi değildir.
- Branch protection GET isteği HTTP 403 döndürdü. Bu tarihte private depo için main koruması etkin değildi. Plan yükseltilmedi, görünürlük değiştirilmedi. Erteleme D9'da kayıtlıdır.
- Dependabot ilk çalışmasını başarıyla yaptı; checkout v7.0.1 ve setup-node v7.0.0 önerileri #2 ve #1 olarak açık. Major sürüm değerlendirmesi yapılmadan otomatik birleştirme yok; mevcut v6 pinli workflow çalıştı. Bu öneriler runtime uygulama bağımlılığı değildir.

Ücretli güvenlik ürünü, public yayın, canlı uygulama deploymentı veya ücretli Actions bütçesi açılmadı. Sonraki commitlerin sonucu GitHub Actions ekranında kendi HEAD değeriyle kontrol edilir.

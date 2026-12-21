# 2026-12-11 — GitHub SSH ve doğrudan main

- Aşama / ilgili iş: M0 kaynak yönetimi.
- Durum: Depoya özel SSH erişimi ve `main` push'u uygulandı ve doğrulandı.

## Ne değişti?

Windows kopyası GitHub'a depoya özel SSH anahtarıyla bağlanıyor. Ders tasarımı commit'leri `main`e taşındı. [GitHub iş akışı](../../operations/github-workflow.md) rutin işler için küçük commit, yerel kontrol, doğrudan push ve ardından Actions doğrulamasını tarif ediyor.

## Yeni kavram

SSH'de bilgisayardaki özel anahtar sunucuya gönderilmeden kimliği doğrular. GitHub'daki açık anahtar bu depoya verilen erişimi tanımlar. Fast-forward bu işte `main`i ders dalının ilerideki commit'lerine taşıdı ve mevcut commit kimliklerini korudu. [Sözlük](../glossary.md)

## Veri nasıl akıyor?

Git, yerel OpenSSH istemcisini çağırır. İstemci GitHub'ın sunucu anahtarını ve depoya özel kimliğini doğrular. GitHub, doğrulanmış commit'leri `main`e alır ve belge kontrolü başlar.

## Neden böyle?

Rutin tek kişilik değişiklikler yerel kontrolden sonra doğrudan gönderilebilir. Bir değişiklik ayrı inceleme gerektirirse dal ve PR kullanılabilir. Yazma anahtarı yalnız bu depoda geçerli, bu nedenle diğer GitHub projelerine erişim kapsamı genişlemiyor. [ADR 0023](../../architecture/adr/0023-solo-main-workflow.md)

## Nasıl kontrol edildi?

- Resmî parmak iziyle eşleştirilen GitHub sunucusu, `ssh -T` ile depoya özel kimliği doğruladı. GitHub kabuk oturumu vermediğinden komut bu başarılı tanımada 1 ile çıktı.
- `git merge --ff-only` ve `git push origin main` başarıyla tamamlandı. Port 22 doğrulama isteği zaman aşımına uğradı ve 128 ile kapandı. `git ls-remote origin refs/heads/main` port 443 üzerinden uzak `d08106b` commit'ini doğruladı ve 0 ile çıktı.
- `node scripts/check-docs.mjs` ve `git diff --check` çıkış kodu 0. GitHub'daki [belge kontrolü](https://github.com/GalipEfeOncu/prospect-opportunity-intelligence/actions/runs/48656663911) başarılı. Uygulama testi M1 kapsamında.

## Sunumda anlatabilirsin

Prospect dokümanlarının ve mimari kararlarının incelenebilir Git geçmişi var. Düzenli commit'ler ana dala aktarılmadan önce yerelde, aktarıldıktan sonra GitHub Actions ile kontrol ediliyor.

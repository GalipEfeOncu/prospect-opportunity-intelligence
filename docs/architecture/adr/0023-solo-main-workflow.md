# ADR 0023: Tek geliştiriciyle doğrulanan commit'leri main'e gönder

- Status: superseded
- Date: 2026-12-11
- Owner: proje yürütücüsü
- Supersedes: [ADR 0019](0019-github-private-source-ci.md)
- Superseded by: [ADR 0029](0029-team-handoff-review-workflow.md)
- Scope: Prospect'in kaynak yönetimi ve yerel Git erişimi.

## Context

Prospect tek geliştiriciyle ilerliyor. Kullanıcı düzenli commit'lerin GitHub'a gitmesini ve küçük değişikliklerin bir PR adımı olmadan `main` üzerinden ilerleyebilmesini istedi. Aynı Windows kopyasından GitHub'a SSH erişimi kurulacak.

## Options considered

- Her iş için çalışma dalı ve PR aç. GitHub'da birleşmeden önce ayrı inceleme alanı sağlar. Küçük, tek kişilik işler için daha fazla adım gerektirir.
- Rutin işleri yerelde doğrulayıp `main`e gönder. Büyük veya ayrık işleri gerektiğinde bir dalda tut. İnceleme istenen işte PR açılabilir.
- SSH kimliği olarak hesaba bağlı anahtar ya da depoya özel anahtar kullan. Hesap anahtarı birden çok depoyla çalışır. Depo anahtarı erişimi Prospect ile sınırlar.

## Decision

Rutin tek amaçlı değişiklikler güncel `main` üzerinde yerelde doğrulanır, küçük commit'lerle kaydedilir ve normal `git push origin main` ile aktarılır. Büyük veya bağımsız çalışma için dal, inceleme gerektiğinde PR kullanılabilir. Uzak geçmiş ilerlemişse farklar incelenir ve geçmiş korunur.

GitHub Actions, `main` push'unda ve varsa PR'da mevcut belge kontrollerini çalıştırmaya devam eder. Depo private kalır. Salt okunur CI tokenı, sabit action sürümleri, plan kotası ve ayrı yayın yetkisi gibi [ADR 0019](0019-github-private-source-ci.md) kapsamındaki ilkeler korunur.

Windows kopyasında SSH erişimi için depoya özel yazma anahtarı tercih edilir. GitHub sunucu anahtarı yayımlanan parmak iziyle doğrulanır. İstemci özel anahtarı kullanıcı profilinde tutulur. GitHub'a yalnız açık anahtar kaydedilir. `origin` ancak özel deponun SSH üzerinden okunabildiği doğrulandıktan sonra değiştirilir.

## Consequences

Rutin değişiklikler daha az adımla yayımlanır ve küçük commit geçmişi görünür kalır. PR kullanılmayan işte GitHub Actions sonucu push'tan sonra gelir. Bu nedenle yerel kontroller ve staged fark incelemesi push'tan önce tamamlanır. Depoya özel SSH anahtarı başka projelere erişim vermez ve gerektiğinde depo ayarından iptal edilir.

## Rollback

Bu akışı değiştirmek gerekirse yeni bir karar kaydet ve iş dalı/PR akışına dön. Bu kopyada SSH erişimini geri almak için `origin`i HTTPS adresine döndür ve depoya ait anahtarı GitHub ayarından kaldır. Yayımlanmış bir değişikliği geri almak için düzeltme veya `git revert` commit'i kullan.

## Revisit trigger

Yeni katkıcı, `main`den otomatik production yayını, PR gerektiren inceleme ihtiyacı ya da anahtarın kaybı veya erişim değişikliği.

## Evidence

[GitHub SSH parmak izleri](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/githubs-ssh-key-fingerprints) · [GitHub depo anahtarları](https://docs.github.com/en/rest/deploy-keys/deploy-keys) · [GitHub çalışma düzeni](../../operations/github-workflow.md)

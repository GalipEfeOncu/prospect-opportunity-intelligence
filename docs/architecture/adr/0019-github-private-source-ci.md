# ADR 0019: Özel kaynak deposu ve GitHub kontrolleri

- Status: superseded
- Date: 2026-10-05
- Owner: proje yürütücüsü
- Superseded by: [ADR 0023](0023-solo-main-workflow.md)
- Scope: GitHub kaynak yönetimi; production yayını değildir. ADR0012'yi tamamlar.

## Context

Ürün ücretli web uygulaması olarak planlanıyor; kullanıcı kaynak kodunu gizli tutarken CV/akademik görünürlük istiyor. İlk GitHub kurulumu için açık yetki verdi. Henüz uygulama kodu yok.

## Options considered

Public kaynak; private kaynak; private kaynak ve ayrı public tanıtım deposu. Ücretli ürün açık kaynak da olabilir, fakat mevcut hedef kaynak erişimini sınırlamak.

## Decision

Ana depo GitHub'da private. Aynı public repoda belirli takip edilen dosyalar gizlenemez. İleride ayrı bir public tanıtım deposunda seçilmiş ekranlar, demo ve mimari özeti yayımlanabilir; bu işlem ayrıca kullanıcı kapsamına alınır. Ana deponun geçmişi public yapılmaz. Açık kaynak lisansı eklenmez; üçüncü taraf bağımlılık lisansları ayrıca geçerlidir.

İlk CI yalnız belge/sözdizimi kontrolüdür. Ubuntu 24.04, .nvmrc Node pini, salt okunur token, commit SHA ile sabit resmi checkout/setup-node actionları; paket yükleme veya deployment yok. Timeout 5 dakika, aynı ref'te eski çalışma iptal edilir. Actions kullanımı plan kotasına tabidir; ücretli plan/bütçe açılmaz. M1'de gerçek app kontrolleri eklenir. Sonraki işler codex/ dalı ve PR üzerinden; squash merge ve birleşen dalı otomatik silme. Branch protection kullanılabilirliği API ile doğrulanır; uygulanmayan kural zorunluymuş gibi raporlanmaz.

## Consequences

Kaynağı yalnız yetkili kişiler görür; CV'de private kod incelenemez. Çalışan ürünün internetten erişimi repo görünürlüğünden bağımsızdır. Tarayıcıya gönderilen HTML/CSS/JavaScript incelenebilir; API sırları, yetkilendirme ve ücret/kota doğrulaması sunucuda tutulur. Private repo uygulama güvenliğinin yerini almaz.

## Rollback

Workflow ve ayar değişiklikleri küçük Git commitleriyle geri alınır; gerekli olduğunda Actions devre dışı bırakılır. Depoyu silmek veya public yapmak geri alma yöntemi değildir. Görünürlük değişimi ayrıca açık kullanıcı talebi gerektirir.

## Revisit trigger

İlk çalışan uygulama, yeni katkıcı, CI kota sorunu, plan değişimi veya açık kaynak/tanıtım yayını talebi.

## Evidence

2026-10-05 resmi kaynak kontrolü: [repo görünürlüğü](https://docs.github.com/en/repositories/creating-and-managing-repositories/about-repositories), [Actions güvenliği](https://docs.github.com/en/actions/reference/security/secure-use), [branch protection ve plan kapsamı](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches). Hesapta gerçekleşen ayarlar [operasyon kaydında](../../operations/github-workflow.md) tutulur.

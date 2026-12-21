# ADR 0030: Herkese açık kaynak deposu ve main kuralları

- Status: accepted
- Date: 2026-12-16
- Owner: proje yürütücüsü
- Scope: kaynak görünürlüğü, kamuya açık depo belgeleri ve birleştirme kuralları. Ekip katkı akışı için [ADR 0029](0029-team-handoff-review-workflow.md).

## Context

Proje yürütücüsü mevcut depoyu geçmişiyle herkese açmayı ve ekipçe sürdürülebilir bir GitHub düzeni kurmayı istedi. Uygulama M1 prototipi olarak sentetik verili yerel demoya sahip.

## Options considered

- Mevcut depoyu geçmişiyle açmak. İnceleme, commit ve ADR bağlantılarını korur. Geçmişin ve Actions kayıtlarının görünürlüğü genişler.
- Ayrı bir kamuya açık kopya hazırlamak. Yayımlanacak geçmiş seçilebilir. İki depo, bağlantılar ve iş sırası ayrı tutulur.
- Görünürlüğü özel tutmak. İnceleme bağlantıları ekip erişimine bağlı kalır.

## Decision

Mevcut GitHub deposu geçmişiyle yayımlanır. Proje yürütücüsü commit yazarı bilgilerinin korunmasını onayladı. Depo ana sayfası çalışan kapsamı, yerel çalıştırmayı ve mimariyi gösterir. Hata ve öneriler Issue şablonlarına, güvenlik bildirimleri özel kanala yönlendirilir. Lisans tercihi proje yürütücüsünün ayrı kararıdır.

`main` için GitHub kuralları PR ve otomatik kontrolleri zorunlu tutar. Ekip incelemesi birleştirme öncesinde yapılır. Mevcut kontroller `Document checks` ve `Application checks` adlarıyla izlenir. Etkin ayarlar, operasyon kaydında doğrulama sonucu olarak belgelenir. [GitHub çalışma düzeni](../../operations/github-workflow.md)

## Consequences

Depo, commit geçmişi ve GitHub Actions kayıtları herkesçe okunabilir. Katkı göndermek için GitHub yetkisi ve inceleme süreci gerekir. Gelecekteki commit, Issue ve PR'larda sentetik veri kullanılır. Kapsam [yol haritası](../../product/roadmap.md) üzerinden ilerler. [GitHub görünürlük davranışı](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/managing-repository-settings/setting-repository-visibility)

## Rollback

Depo sahibi ayarlardan erişimi tekrar kısıtlayabilir. Önceden alınmış kopyalar ve herkese açık fork'lar kalabilir. Hatalı bir birleştirme veya belge değişikliği ekip kararıyla yeni commit ile geri alınır.

## Revisit trigger

Yeni lisans kararı, gerçek veri kullanımına geçiş veya zorunlu CI/inceleme koşullarının değişmesi.

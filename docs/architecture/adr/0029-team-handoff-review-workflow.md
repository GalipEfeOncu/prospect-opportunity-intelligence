# ADR 0029: Ekip devri ve birleştirme öncesi inceleme

- Status: accepted
- Date: 2026-12-15
- Owner: proje yürütücüsü
- Supersedes: [ADR 0023](0023-solo-main-workflow.md)
- Scope: depo içi ajan başlangıcı ve ekip katkılarının GitHub incelemesi.

## Context

Proje ikinci bir ekip üyesine devrediliyor. Yeni ajan, önceki sohbetlere erişmeden sıradaki işi ve gereken kanıtı bulabilmeli. Proje yürütücüsü ekip arkadaşının commit'lerini birlikte incelemek istiyor. B5 doğrulandı ve B6 sırada.

## Options considered

- Tek geliştirici akışını sürdürüp `main`e giden commit'leri sonradan incelemek. Az adım gerektirir. Hatalı değişiklik ekip incelemesinden önce ortak dala ulaşabilir.
- Depoda bir aktif iş kaydı tutup her küçük işi taslak PR üzerinden incelemek. Ajan ve ekip aynı kapsamı ve test kanıtını görür. Her iş için bir inceleme ve birleştirme adımı eklenir.
- Sıradaki işi bir GitHub Issue veya Project panosundan seçmek. Paralel ekip çalışmasına uygun olabilir. Mevcut tek iş sırası için ek bir durum kaynağı ve açılışta GitHub erişimi gerekir.

## Decision

Depo kökündeki `AGENTS.md` ve `README.md`, [aktif iş kaydına](../../operations/agent-handoff.md) gider. `main` üzerindeki kayıtta aynı anda bir iş kimliği, dalı, sınırlı okuma listesi ve kabul ölçütleri tutulur. Geçmiş oturumlar `MEMORY.md` içinde saklanır. Eksik iş aynı dalda sürdürülür. Kapanan işin PR'ı incelenirken, sonraki işin kaydı aynı PR'da hazırlanır ve birleştirmeyle geçerli olur.

Her iş dalı mevcut kontrollerden geçer ve bir taslak PR ile incelemeye sunulur. Yayımlanmış commit, test sonuçları ve inceleme yolu kaydedilir. Birleştirme ekip kararıdır. İlk devir belgeleri, ekip yeni düzeni ortak daldan alabilsin diye önceki tek geliştirici düzeniyle `main`e gönderilir. [Uygulama adımları](../../operations/github-workflow.md)

## Consequences

Yeni ajan işi az sayıda dosyadan alabilir. İnceleme öncesi `main` sabit kalır ve düzeltmeler aynı PR'da izlenir. Kartın güncel kalması PR kapanışının parçasıdır. GitHub sunucu korumasının güncel durumu doğrulanana kadar ekip prosedüre dayanır. [D9](../../engineering/technical-debt.md)

## Rollback

İş akışını değiştirmek gerekirse yeni ADR ile karar alınır. İlgili belge değişiklikleri Git üzerinden ekip kararıyla geri alınabilir. Geçmiş oturumlar, uygulama verisi ve açık inceleme kayıtları saklanır.

## Revisit trigger

Birden fazla iş aynı anda açık tutulduğunda, aktif kart ile PR'lar ayrıştığında veya sunucu tarafı dal koruması etkinleştirilebildiğinde akışı yeniden değerlendir.

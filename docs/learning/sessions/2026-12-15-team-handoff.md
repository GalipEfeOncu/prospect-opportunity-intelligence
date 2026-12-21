# 2026-12-15 — Ekip devri ve PR incelemesi

- Aşama / ilgili iş: M1 B5 sonrası ekip devri.
- Durum: devir akışı tasarlandı, depoya yazıldı ve temiz kopyada denetlendi. Sıradaki B6.1 uygulaması açık.

## Ne değişti?

[Başlangıç rehberi](../../START-HERE.md) ajanla ilk oturumu, [aktif iş](../../operations/agent-handoff.md) sıradaki teslimi tarif ediyor. [GitHub akışı](../../operations/github-workflow.md) ile yapılan iş tek bir taslak PR'da incelemeye açılıyor.

## Yeni kavram

Taslak PR, bir çalışma dalının commit'lerini ekip üyelerine gösterir. Prospect'te ekip değişiklikleri ve test sonuçlarını buradan inceler ve uygun olduğunda birleşme kararı verir.

## Veri nasıl akıyor?

“devam et” → `AGENTS.md` → `origin/main` üzerindeki aktif iş → iş dalı ve yerel kontroller → taslak PR → ekip incelemesi. Kartın bir sonraki işini içeren değişiklik de o PR ile birleşir.

## Neden böyle?

Aktif iş kaydı önceki sohbetlere erişmeden doğru kapsamı gösterir. Taslak PR değişiklikler ana dala ulaşmadan bir inceleme alanı açar. Ekip her küçük iş için bir inceleme adımı üstlenir. Ayrıntılar [ADR 0029'da](../../architecture/adr/0029-team-handoff-review-workflow.md).

## Nasıl kontrol edildi?

- `node scripts/check-docs.mjs` (exit 0). İlk devir commit'inde 122 Markdown dosyası, 464 yerel bağlantı, 29 ADR ve runtime sürümleri kontrol edildi.
- `git diff --check` ve `git diff --cached --check` (exit 0). Belge farklarında boşluk hatası saptanmadı.
- `git clone --no-hardlinks --single-branch --branch main` (exit 0) ile temiz yerel kopya oluşturuldu. Bu kopyada `git show origin/main:docs/operations/agent-handoff.md` üzerinden B6.1 bulundu. `node --input-type=module -` (exit 0) ile kök belge bağlantıları, ilgili bölüm başlıkları, dal kimliği ve PR şablonu kontrol edildi.
- Oturum kapsamı belge ve GitHub çalışma düzeniydi. Ajanın arkadaşın hesabındaki açılışı ve mevcut sunucu dal koruması ayrıca doğrulanmayı bekliyor.

## Sunumda anlatabilirsin

Kurulumdan sonra geliştirici önce aktif işi ve kabul ölçütlerini görüyor. Commit'ler taslak PR ile paylaşılıyor ve ekip test kanıtını inceledikten sonra ana dala alıyor.

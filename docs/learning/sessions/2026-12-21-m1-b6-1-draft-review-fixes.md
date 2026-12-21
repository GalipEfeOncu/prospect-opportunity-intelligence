# 2026-12-21 — B6.1 taslak inceleme düzeltmeleri

- Aşama / ilgili iş: M1 B6.1, [taslak PR #5](https://github.com/GalipEfeOncu/prospect-opportunity-intelligence/pull/5).
- Durum: uzun alıntılar ve yazma sonrası bütünlük için iki düzeltme uygulandı. Birleşme öncesi ekip incelemesi bekliyor.

## Ne değişti?

Şablon dört adet 1.000 karakterlik gözlemi tam saklayacak alana sahip. Taslağın konusu, gövdesi veya dayanakları değiştiğinde veri tabanı son hâlin şablonla uyumunu kontrol ediyor. [Migration](../../../supabase/migrations/20261221000000_draft_render_integrity.sql)

## Yeni kavram

Ertelenmiş kısıt, birden fazla yazma bittiğinde oluşan son durumu denetler. Prospect'te taslak satırı ve dayanakları tek işlemde yazılabilir. İşlem tamamlanırken saklanan gövde bu dayanaklarla uyuşmalıdır.

## Veri nasıl akıyor?

Kayıtlı gözlem ve teklif → yerel şablon → taslak ve dayanak satırları → işlem sonu doğrulaması. Aday ekranı kaydın doğrulanmış hâlini açar.

## Neden böyle?

Alıntıları kırpmak onların kaynakla birebir eşleşmesini bozar. 5.200 karakterlik gövde alanı alıntıları, teklif ve aday adlarını, teklif açıklamasını ve sabit metni kapsar. Kural yeni bir migration ile eklendiği için ilk B6.1 migration'ını uygulamış yerel kurulumlar da ileriye güncellenebilir. [ADR 0031](../../architecture/adr/0031-evidence-grounded-template-drafts.md)

## Nasıl kontrol edildi?

- `pnpm install --frozen-lockfile`, `pnpm check:domain`, `pnpm check:web` ve `pnpm test:db` (exit 0). Geçici PostgreSQL dört alıntının kesilmediğini, tek başına tutarsız konu/gövde ve dayanak değişikliklerinin reddedildiğini doğruladı. Tutarlı yazma ve bütün taslağın tek işlemde kaldırılması kabul edildi.
- `pnpm test:browser` (exit 0). Masaüstü ve 390 pikselde Chromium testleri taslak açma, dayanağa klavyeyle gitme ve süresi dolan dayanak uyarısını doğruladı.
- `node scripts/check-docs.mjs` ve `git diff --check` (exit 0).

## Sunumda anlatabilirsin

Şablon geçerli alıntıları bütünüyle saklar. Veri tabanı, taslağın konusu ve gövdesiyle dayanaklarının işlem sonunda birbirini doğrulamasını sağlar.

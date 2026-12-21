# 2026-12-21 — B6.2 taslak düzenleme ve çıktı

- Aşama / ilgili iş: M1 B6.2, yerel `main`.
- Durum: taslak düzenleme, pano ve CSV uygulandı. B6.3 araştırma silme sonraki iş.

## Ne değişti?

Taslağın konu ve kapanış seçenekleri değiştirilebiliyor. Kullanıcı kanıt cümlelerini seçip sıralayabiliyor. Sunucu güncel taslağı panoya ve aynı araştırmanın seçili taslaklarını CSV'ye hazırlıyor. [Düzenleme ekranı](../../../apps/web/src/workspace/draft-editor.tsx) · [Sunucu işlemleri](../../../apps/web/src/server/draft-api.ts)

## Yeni kavram

Sürüm denetimi, bir kaydı düzenlemeye başladığın sürümün hâlâ geçerli olup olmadığını kontrol eder. Prospect, başka bir sekme bu sırada kaydettiyse kendi seçimlerini ekranda tutar ve eski isteği 409 ile reddeder.

## Veri nasıl akıyor?

Konu, kapanış ve alıntı seçimi → beklenen sürüm ve oturum denetimi → veri tabanında şablonu oluşturma → kaydetme. Pano ve CSV isteğinde yeni bir kanıt kontrolü yapılır.

## Neden böyle?

Saklanan firma cümleleri kayıtlı gözlemlerden gelir. Şablon seçenekleri, bir iddianın kaynağını veri tabanında kontrol edilebilir kılar. CSV üretimi alanları kaçışlar ve formül olarak yorumlanabilen başları metin olarak çıkarır. [ADR 0032](../../architecture/adr/0032-versioned-draft-edit-and-export.md)

## Nasıl kontrol edildi?

- `pnpm install --frozen-lockfile`, `pnpm check:domain`, `pnpm check:web` ve `pnpm test:db` exit 0. Web birim testleri CSV alanlarını, DB testi sürüm yarışını ve çalışma alanı sınırını denetledi.
- `pnpm test:browser` exit 0. Masaüstü ve 390 pikselde düzenleme, pano, CSV, 409 sonrası seçimler ve süresi dolmuş dayanakla çıktı reddi doğrulandı.
- `node scripts/check-docs.mjs` ve `git diff --check` exit 0.
- `git push origin main` exit 1. GitHub `GH013` ile doğrudan gönderimi reddetti. Kural PR ve iki başarılı GitHub kontrolü gerektiriyor. İş yerel `main`de duruyor. [Etkin dal kuralları](https://github.com/GalipEfeOncu/prospect-opportunity-intelligence/rules/29710531)

## Sunumda anlatabilirsin

Kullanıcı aynı taslağı iki sekmede açarsa son kaydı yanlışlıkla ezemez. Kopyalama ve indirme sırasında sunucu, taslağın dayanaklarını yeniden denetler.

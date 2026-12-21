# Aktif iş ve proje devri

`main` üzerindeki bu sayfa ekibin ortak iş sırasını gösterir. İlk oturum için [Beş dakikada proje](../START-HERE.md), değişiklikleri incelemek için [GitHub çalışma düzeni](github-workflow.md).

## Son doğrulanan durum

M1 B1–B6.1 `main` üzerinde doğrulandı. B6.1 yerel taslağı kaydediyor ve cümlelerini kanıta bağlıyor. B6.2, konu ve gövde seçimlerini sürümlü olarak kaydediyor, hazır taslağı panoya ve seçili taslakları CSV'ye alıyor. [B6.1 birleşmesi](https://github.com/GalipEfeOncu/prospect-opportunity-intelligence/pull/5) · [B6.2 kararı](../architecture/adr/0032-versioned-draft-edit-and-export.md)

## Aktif iş

- **Kimlik:** M1 B6.3
- **Durum:** B6.2 `origin/main` üzerinde doğrulanınca başlar. Uzak durumu kontrol et.
- **Dal:** `codex/m1-b6-3-research-deletion`
- **Kullanıcı sonucu:** Kullanıcı kendi araştırmasını ve bağlı sonuçlarla taslakları silebilsin. Geç kalan işleyici silinen kayıtları geri getiremesin.
- **B6'nın ardından:** B7 çevrimdışı kabul. [Uygulama kapsamı](../product/implementation-backlog.md)

### İlk okunacak yerler

1. [Veri saklama kararı](../architecture/adr/0018-retention.md), [veri modeli](../database/data-model.md#zorunlu-bütünlük) ve [API sözleşmesi](../api/contract.md#kaynaklar).
2. [İşleyici ve geç yazma sınırı](../architecture/adr/0028-local-fixture-research-worker.md), [B6.1 taslak kayıtları](../architecture/adr/0031-evidence-grounded-template-drafts.md) ve [B6.2 sürümleri](../architecture/adr/0032-versioned-draft-edit-and-export.md).
3. [Ekran şartnamesi](../design/experience-spec.md), [ürün](../../PRODUCT.md), [tasarım](../../DESIGN.md) ve [prospect-ui becerisi](../../.agents/skills/prospect-ui/SKILL.md). Testler için [veri tabanı](../../scripts/test-database.mjs) ve [tarayıcı](../../apps/web/tests/demo.spec.ts) başlangıç noktalarıdır.

### Kabul ölçütleri

- Silme oturuma bağlı çalışır. İkinci örnek hesap başka çalışma alanındaki araştırmayı silemez. Aynı istek tekrar geldiğinde veri veya kota ikinci kez değişmez.
- Silme, ilişkili aday, gözlem, taslak ve dayanak kayıtlarını kapsar. Araştırma verisi eski bir işleyici denemesiyle geri gelmez. Kullanım ve kayıt saklama davranışı veri sözleşmesine göre doğrulanır.
- Geçici veri tabanında silme ile işleyici yayınına ait yarış sınanır. Masaüstü ve 390 pikselde silme onayı ve son durum klavyeyle kullanılabilir.

## Devam ve devir

- `origin/main` üzerindeki kimliği esas al. Aynı işin dalı varsa oradan sürdür, açık PR varsa bağlantısını ve durumunu kontrol et. İnceleme bekleyen PR için durum ve bağlantı ver. Kapsam içi düzeltmeleri mevcut dalda tut.
- Yarım işte bu kimliği koru. Son doğrulanmış adımı, yarım kalan kısmı ve engeli `MEMORY.md` ile mevcut PR'a yaz. İzlenen yerel dosyalar başkasının çalışmasını içeriyorsa bunları koru ve çakışan iş varsa durumu bildir.
- Kabul ölçütleri doğrulanınca aynı PR'da bu sayfayı sıradaki küçük işe güncelle. Hazır PR başlığı ve açıklaması bitirilen işin kimliğini taşır. Güncelleme ancak ekip PR'ı birleştirdiğinde ortak iş sırasına yansır.

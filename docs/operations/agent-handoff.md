# Aktif iş ve proje devri

`main` üzerindeki bu sayfa ekibin ortak iş sırasını gösterir. İlk oturum için [Beş dakikada proje](../START-HERE.md), değişiklikleri incelemek için [GitHub çalışma düzeni](github-workflow.md).

## Son doğrulanan durum

M1 B1–B5 `main` üzerinde doğrulandı. Örnek hesapla teklif seçilebiliyor, yerel işleyici sentetik adayları puanlayabiliyor ve her puan katkısı arayüzdeki kanıta bağlanıyor. [B5 uygulama ve test kaydı](../learning/sessions/2026-12-11-m1-b5-fixture-research.md) · [B5 GitHub kontrolleri](https://github.com/GalipEfeOncu/prospect-opportunity-intelligence/actions/runs/48775437804)

B6.1, [taslak PR #5](https://github.com/GalipEfeOncu/prospect-opportunity-intelligence/pull/5) üzerinden ekip incelemesinde. Aday panelinden tek yerel taslak üretiliyor. İnceleme düzeltmeleri uzun alıntıları ve sonraki taslak/dayanak yazmalarını kapsıyor. [B6.1 kaydı](../learning/sessions/2026-12-20-m1-b6-1-evidence-draft.md) · [ADR 0031](../architecture/adr/0031-evidence-grounded-template-drafts.md)

## Aktif iş

- **Kimlik:** M1 B6.2
- **Durum:** B6.1 PR'ı ekip tarafından `main`e alındıktan sonra başlar. Başlamadan önce aynı kimliğe ait uzak dalı ve açık PR'ı kontrol et. B6.1 hâlâ birleşmemişse onun PR'ına bak ve çalışmayı bekle.
- **Dal:** `codex/m1-b6-2-edit-copy-csv`
- **Kullanıcı sonucu:** Kullanıcı bir taslağın konusunu ve gövdesini düzenleyip kaydedebilsin, hazır taslağı kopyalayabilsin ve seçili taslakları güvenli CSV olarak dışa aktarabilsin. Hiçbir şey gönderilmez.
- **B6'nın kalan sırası:** B6.3 silme ve eski işleyici yazımının engellenmesi. B7 çevrimdışı kabul bunlardan sonra gelir. [Uygulama kapsamı](../product/implementation-backlog.md)

### İlk okunacak yerler

1. B6.1'in taslak modeli ve kuralları: [ADR 0031](../architecture/adr/0031-evidence-grounded-template-drafts.md), [API sözleşmesi](../api/contract.md#kaynaklar), [veri modeli](../database/data-model.md#zorunlu-bütünlük). Düzenleme gövde kuralını gevşeteceği için ADR 0031'i değiştiren yeni bir ADR gerekir. [Teknik borç D12](../engineering/technical-debt.md) ortak kullanılabilirlik kuralını anar.
2. [Taslak inceleme](../design/experience-spec.md#taslak-inceleme), [ürün](../../PRODUCT.md), [tasarım](../../DESIGN.md) ve [prospect-ui becerisi](../../.agents/skills/prospect-ui/SKILL.md). Kodda başlangıç noktaları [taslak ekranı](../../apps/web/src/workspace/draft-review.tsx) ve [`reviewDraft`](../../packages/domain/src/draft.ts).
3. [Test stratejisi](../testing/strategy.md) ve mevcut [DB testi](../../scripts/test-database.mjs) ile [tarayıcı testi](../../apps/web/tests/demo.spec.ts).

### Kabul ölçütleri

- Düzenleme konu ve gövdeyi kaydeder, sürüm denetimiyle eşzamanlı düzenlemede 409 verir ve kaydedilmemiş içerik kaybolmaz. Düzenlenmiş metinde bir firma cümlesinin dayanağı belirsizleşirse bu görünür biçimde işaretlenir. Dayanaksız yeni firma iddiası kabul edilmez.
- Kopyalama yalnız **Hazır** taslakta çalışır. **İnceleme gerekli** taslak (B6.1'de dayanağın süresi dolmuş) kopyalanamaz ve dışa aktarılamaz. Kopyalamadan sonra somut onay görünür. Otomatik gönderim yoktur.
- CSV yalnız izinli alanları ve seçili, kullanıcının kendi çalışma alanındaki taslakları içerir. `=`, `+`, `-`, `@`, sekme ve satır başı ile başlayan hücreler etkisizleştirilir. Alıcı adresi alanı yoktur. İkinci örnek hesap başkasının taslağını düzenleyemez, kopyalayamaz veya dışa aktaramaz.
- DB ve tarayıcı testleri geçici veri tabanında geçer. Masaüstü ve 390 pikselde düzenleme, kopyalama, dışa aktarma ve klavye doğrulanır. Örnek akış yerelde kalır.

## Devam ve devir

- `origin/main` üzerindeki kimliği esas al. Aynı işin dalı varsa oradan sürdür, açık PR varsa bağlantısını ve durumunu kontrol et. İnceleme bekleyen PR için durum ve bağlantı ver. Kapsam içi düzeltmeleri mevcut dalda tut.
- Yarım işte bu kimliği koru. Son doğrulanmış adımı, yarım kalan kısmı ve engeli `MEMORY.md` ile mevcut PR'a yaz. İzlenen yerel dosyalar başkasının çalışmasını içeriyorsa bunları koru ve çakışan iş varsa durumu bildir.
- Kabul ölçütleri doğrulanınca aynı PR'da bu sayfayı sıradaki küçük işe güncelle. Hazır PR başlığı ve açıklaması bitirilen işin kimliğini taşır. Güncelleme ancak ekip PR'ı birleştirdiğinde ortak iş sırasına yansır.

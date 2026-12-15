# Aktif iş ve proje devri

`main` üzerindeki bu sayfa ekibin ortak iş sırasını gösterir. İlk oturum için [Beş dakikada proje](../START-HERE.md), değişiklikleri incelemek için [GitHub çalışma düzeni](github-workflow.md).

## Son doğrulanan durum

M1 B1–B5 doğrulandı. Örnek hesapla teklif seçilebiliyor, yerel işleyici sentetik adayları puanlayabiliyor ve her puan katkısı arayüzdeki kanıta bağlanıyor. [B5 uygulama ve test kaydı](../learning/sessions/2026-12-11-m1-b5-fixture-research.md) · [B5 GitHub kontrolleri](https://github.com/GalipEfeOncu/prospect-opportunity-intelligence/actions/runs/48775437804)

## Aktif iş

- **Kimlik:** M1 B6.1
- **Durum:** Başlamaya hazır. Başlamadan önce aynı kimliğe ait uzak dalı ve açık PR'ı kontrol et.
- **Dal:** `codex/m1-b6-1-evidence-draft`
- **Kullanıcı sonucu:** Demoda mevcut araştırmanın bir adayından yerel şablonla kanıta bağlı tek taslak üret. Kullanıcı taslağı ve dayanaklarını önizleyebilsin ve sayfayı yenileyince aynı kaydı tekrar açabilsin.
- **B6'nın kalan sırası:** B6.2 taslak düzenleme, kopyalama ve güvenli CSV. B6.3 silme ve eski işleyici yazımının engellenmesi. B7 çevrimdışı kabul bunlardan sonra gelir. [Uygulama kapsamı](../product/implementation-backlog.md)

### İlk okunacak yerler

1. Taslak kaynakları ve demo kökeni için [API sözleşmesi](../api/contract.md#kaynaklar), kayıt bütünlüğü için [veri modeli](../database/data-model.md#zorunlu-bütünlük). Uygulamaya geçerken ilgili davranış ve veri belgelerini güncelle.
2. Yerel ve sağlayıcısız çalışma için [ADR 0021](../architecture/adr/0021-zero-provider-cost-demo.md), yayımlanmış aday ve gözlemler için [ADR 0028](../architecture/adr/0028-local-fixture-research-worker.md).
3. [Taslak inceleme](../design/experience-spec.md#taslak-inceleme), [ürün](../../PRODUCT.md), [tasarım](../../DESIGN.md) ve [prospect-ui becerisi](../../.agents/skills/prospect-ui/SKILL.md). Kodda başlangıç noktası [B5 sonuç ekranı](../../apps/web/src/workspace/research-results.tsx).
4. Kontrol komutları ve mevcut sentetik testler için [test stratejisi](../testing/strategy.md).

### Kabul ölçütleri

- Sonuç ekranından bir aday seçilince araştırmanın sabit teklif sürümüne bağlı yerel şablon taslağı oluşur. Arayüz sentetik kökeni gösterir, taslak ve dayanakları tekrar açılır.
- Firma hakkındaki her cümle, aynı çalışma alanı, araştırma ve adaya ait kullanılabilir bir gözlem kaydına gider. Teklif hakkındaki cümleler sabit teklif sürümüne gider. Eksik, süresi geçmiş veya kullanılamaz dayanakla firma iddiası üretilmez. Sürüm uyuşmazlığı reddedilir.
- İkinci örnek hesap ilk hesabın adayından taslak oluşturamaz, taslağı okuyamaz ve kendi taslağına yabancı gözlem bağlayamaz. API/veri sınırı ve olumsuz örnekler testte yer alır. İş kabulü varsa sözleşmedeki tekrar güvenliği ve kota sınırları korunur.
- Uygulama kontrolleri ve varsa migration temiz bir geçici veri tabanında geçer. Masaüstü ve 390 pikselde taslak açma, dayanakları görme ve klavyeyle gezinme doğrulanır. Örnek akış yerelde kalır ve gönderim işlemi içermez.

## Devam ve devir

- `origin/main` üzerindeki kimliği esas al. Aynı işin dalı varsa oradan sürdür, açık PR varsa bağlantısını ve durumunu kontrol et. İnceleme bekleyen PR için durum ve bağlantı ver. Kapsam içi düzeltmeleri mevcut dalda tut.
- Yarım işte bu kimliği koru. Son doğrulanmış adımı, yarım kalan kısmı ve engeli `MEMORY.md` ile mevcut PR'a yaz. İzlenen yerel dosyalar başkasının çalışmasını içeriyorsa bunları koru ve çakışan iş varsa durumu bildir.
- Kabul ölçütleri doğrulanınca aynı PR'da bu sayfayı sıradaki küçük işe güncelle. Hazır PR başlığı ve açıklaması bitirilen işin kimliğini taşır. Güncelleme ancak ekip PR'ı birleştirdiğinde ortak iş sırasına yansır.

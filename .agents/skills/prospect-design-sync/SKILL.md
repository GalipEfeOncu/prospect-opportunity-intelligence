---
name: prospect-design-sync
description: Update or review Prospect's use cases, UML diagrams, ADR links, and requirement-to-test traceability when an architecture or design document changes.
---

# Prospect tasarım belgelerini eşleştir

1. [Tasarım dizininden](../../../docs/design/README.md) etkilenen görünümü seç. Önce davranışın geçerli kaynağını oku. Kapsam için [MVP](../../../docs/product/mvp.md), endpoint için [API](../../../docs/api/contract.md), kalıcı ilişkiler için [veri modeli](../../../docs/database/data-model.md) kullanılır.
2. `UC-01` etkileniyorsa kullanım metnindeki aktör, ön koşul ve hata dallarını ilgili sıra diyagramıyla karşılaştır. Sınıf diyagramındaki adları ve çoklukları veri sözleşmesiyle karşılaştır. Değişen koşulu [izlenebilirlik tablosundaki](../../../docs/testing/research-traceability.md) beklenen kontrole bağla.
3. Kararı değiştiren bir çalışma için [ADR dizinindeki](../../../docs/architecture/adr/README.md) mevcut kaydı ve [AGENTS.md](../../../AGENTS.md) kurallarını uygula. Eğitim açıklamalarında örnek tasarım, kabul edilmiş karar ve gözlenen test sonucunun durumunu açıkça belirt.
4. `.puml` değiştiyse tasarım dizinindeki yerel komutla ilgili SVG'yi yeniden üret ve görseli incele. Belge değişikliklerinde `node scripts/check-docs.mjs` ve `git diff --check` çalıştır. Gerçek test sonucunu ancak çalıştırılan komut ve kapsamla kaydet.

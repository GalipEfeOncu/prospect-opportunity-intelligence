# Sıradaki küçük işler — M1

Her iş AGENTS kapanışı ve kısa ders içerir; sıradaki milestone otomatik geçilmiş sayılmaz.

1. **B1 / doğrulandı:** Sabit sürümlerle Next.js ve TypeScript temeli, yerel Supabase kurulumu ve sentetik çalışma alanı. Temiz kurulum, format/lint/typecheck/build, demo yapılandırması ve yerel giriş/okuma/çıkış doğrulandı. [Kurulum ve kontroller](../../apps/web/README.md) · [ADR 0024](../architecture/adr/0024-local-web-foundation.md)
2. **B2 / doğrulandı:** Teklif sürümü, gözlem ve puan dökümü [domain paketinde](../../packages/domain/README.md). Pozitif, bilinmeyen, çelişkili, eski ve eşdeğer çözüm vakaları sentetik testlerde doğrulandı. [ADR 0025](../architecture/adr/0025-domain-scoring-inputs.md)
3. **B3 / doğrulandı:** İki sentetik hesap ve çalışma alanı ayrımı. Araştırma, iş kaydı ve analiz hakkı rezervasyonu tek işlemde oluşur. [Geçici DB testleri](../testing/strategy.md) migration tekrarını, negatif yetkiyi, eşzamanlı tekrarı, kota yarışını ve işlem geri almayı doğruladı. [ADR 0026](../architecture/adr/0026-atomic-research-admission.md)
4. **B4 / doğrulandı:** Türkçe çalışma alanı, teklif oluşturma ve sürümleme, üç adımlı araştırma formu, ayrı Ayarlar ve tema. [Tarayıcı testi](../../apps/web/tests/demo.spec.ts) masaüstü ve 390 pikselde klavyeyi, form hatalarını, eski sürümün korunmasını ve araştırma tekrarını doğrular. [ADR 0027](../architecture/adr/0027-workspace-forms-boundary.md)
5. **B5 / doğrulandı:** Yerel işleyici ve sentetik keşif, B2 puanlaması ve kaynakla bağlı sonuç paneli. Kısmi, boş, iptal ve kota durumları veri tabanı ve masaüstü/390 piksel tarayıcı testlerinde doğrulandı. [ADR 0028](../architecture/adr/0028-local-fixture-research-worker.md) · [Kontroller](../testing/strategy.md)
6. **B6 / sıradaki:** Seçim → fixture taslak → düzenle/kopyala/export → silme. Kabul: claim referansları, CSV güvenliği, delete/late worker; uçtan uca kontrol. Ders: grounding ve veri yaşam döngüsü. [İlk küçük iş ve kabul ölçütleri](../operations/agent-handoff.md)
7. **B7:** M1 demo/sunum yürüyüşü ve tekrarlanabilir kurulum, açık kalan M2 kapıları. Kabul: gerçek komut/ekran kanıtı; internet kapalı servisleri yeniden başlatıp tam akış, dış çağrı engeli ve güvenli yerel reset; kullanıcının açıklayacağı kısa veri akışı.

M2de gerçek adapter açmak için kaynak/kota/model erişimi önce doğrulanır. İlk müşterinin olmaması B1–B7yi durdurmaz. Bu backlog uygulandı listesi değildir.

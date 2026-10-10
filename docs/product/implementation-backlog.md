# Sıradaki küçük işler — M1

Her iş AGENTS kapanışı ve kısa ders içerir; sıradaki milestone otomatik geçilmiş sayılmaz.

1. **B1 / sıradaki:** Sabit runtime/lock üzerinde Next/TypeScript ve gerekli kontrol scriptleri, local DB kurulum rehberi. Kabul: temiz kurulum, lint/typecheck/build, fixture-only config; [ücretsiz profil](../architecture/execution-profiles.md) sınırları ve dış servise bağımlı olmayan yerel giriş/veri. Ders: workspace, TypeScript, build.
2. **B2:** Domain offer/evidence/rubric sözleşmesi ve sentetik vakalar. Kabul: pozitif/unknown/çelişki/eski/eşdeğer çözüm puan testleri. Ders: schema ve deterministik kural.
3. **B3:** SQL migration, sentetik iki tenant, auth sınırı, outbox/usage reservation. Kabul: disposable DB replay, negatif yetki ve double-submit/race. Ders: SQL, RLS, transaction/idempotency.
4. **B4:** Uygulama kabuğu ve teklif/araştırma formu; ayrı Ayarlar. Kabul: Türkçe, klavye, 390px; sentetik etiket. Ders: component, state, erişilebilirlik.
5. **B5:** Simüle keşif ve job durumları → sonuç/kanıt paneli. Kabul: partial/empty/cancel/quota; kaynak/puan ilişkisi. Ders: queue, provenance.
6. **B6:** Seçim → fixture taslak → düzenle/kopyala/export → silme. Kabul: claim referansları, CSV güvenliği, delete/late worker; uçtan uca kontrol. Ders: grounding ve veri yaşam döngüsü.
7. **B7:** M1 demo/sunum yürüyüşü ve tekrarlanabilir kurulum, açık kalan M2 kapıları. Kabul: gerçek komut/ekran kanıtı; internet kapalı servisleri yeniden başlatıp tam akış, dış çağrı engeli ve güvenli yerel reset; kullanıcının açıklayacağı kısa veri akışı.

M2de gerçek adapter açmak için kaynak/kota/model erişimi önce doğrulanır. İlk müşterinin olmaması B1–B7yi durdurmaz. Bu backlog uygulandı listesi değildir.

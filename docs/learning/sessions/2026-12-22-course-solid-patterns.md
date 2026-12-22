# 2026-12-22 — UC-01 tasarım kalıpları ve SOLID

- Aşama / ilgili iş: Yazılım Tasarımı ve Mimarisi dersi, UC-01 tasarım savunması.
- Durum: Ders özeti hazırlandı ve mevcut kodla karşılaştırıldı. Uygulama geliştirmesi yapılmadı.

## Ne değişti?

[Ders özeti](../../design/patterns-and-solid.md) her kalıbı bir problem, seçim, bedel ve kod veya tasarım kanıtıyla eşliyor. Beş SOLID ilkesi ve iki önce/sonra örneği aynı araştırma akışı üzerinden açıklanıyor.

## Yeni kavram

Transactional Outbox, sonradan yapılacak işi araştırma ve kota kaydıyla aynı veri tabanı işlemi içinde kaydeder. İşleyici kalıcı iş kaydını sonradan alır. [Kabul kararı](../../architecture/adr/0026-atomic-research-admission.md)

## Veri nasıl akıyor?

Teklif sürümü ve kriterler → araştırma API'si → araştırma, kota ve outbox kayıtları → yerel işleyici → domain puanlaması → kayıtlı sonuç ve gözlem.

## Neden böyle?

İşleyicinin yaşam döngüsü ve puan kuralları ayrı değişir. İşleyici araştırmayı yürütür. `evaluateFit` gözlemleri ve değerlendirme zamanını girdi olarak alır. Arama kaynağını değiştirme seçeneği UML'de Adapter ile gösterilir. İkinci bir uygulama eklendiğinde aynı boş sonuç ve hata sözleşmesini sınamak gerekir. [Puanlama kararı](../../architecture/adr/0025-domain-scoring-inputs.md) · [Sınıf görünümü](../../design/class-diagram.md)

## Nasıl kontrol edildi?

API, SQL kabul işlemi, yerel işleyici, domain puanlayıcısı ve mevcut test kaynakları ders tablosuyla karşılaştırıldı. `node scripts/check-docs.mjs` ve `git diff --check` çıkış kodu `0`. Bu oturum belge kontrolüyle sınırlıydı.

## Sunumda anlatabilirsin

Araştırma API'si kullanıcıya tek giriş sunuyor. Araştırma ve kota kaydıyla aynı işlemde Outbox kaydı oluşturuyoruz. Puanlama çekirdeği işi alan işleyiciden ayrı, bu yüzden puan kurallarını kendi girdileriyle sınayabiliyoruz.

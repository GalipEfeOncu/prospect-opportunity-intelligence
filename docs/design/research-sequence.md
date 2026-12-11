# UC-01 araştırma sıra diyagramı

Durum: M1 davranış tasarımı. Diyagram, [kullanım senaryosunun](use-cases.md) başlatma, işleme ve sonucu okuma adımlarını gösterir. Oturum ve girdi hatalarının ayrıntıları kullanım senaryosu metnindedir.

![Ajans kullanıcısı, API, araştırma servisi, PostgreSQL, iş dağıtıcı ve worker arasındaki UC-01 mesajları](diagrams/research-sequence.svg)

[Düzenlenebilir UML kaynağı](diagrams/research-sequence.puml)

- **Kabul isteği senkron.** Kullanıcı yanıt almadan önce yetki, girdi ve kota doğrulanır. Aynı istek eşzamanlı gelirse atomik kabul işlemi istek anahtarı benzersizliğini ve içerik karşılaştırmasını korur.
- **B3 doğrulaması.** Diyagramın PostgreSQL kabul adımı, Supabase üzerinden gerçek Auth oturumlarıyla sınanır. Uygulama rotası ve iş dağıtımı sonraki aşamalarda bağlanır. [ADR 0026](../architecture/adr/0026-atomic-research-admission.md) · [Doğrulama](../testing/research-traceability.md)
- **Araştırma asenkron.** Kabul yanıtı işin kaydedildiğini bildirir. İş dağıtıcı kaydı daha sonra alır. İş yürütücü çalışma alanını ve geçerli iş denemesini kontrol edip sonuçları sunucu tarafında kaydeder.
- **Sonuç ayrı istekle okunur.** Kullanıcı iş sürerken veya kısmen tamamlandığında durumu açabilir. İptal ve silme sınırları [durum akışlarında](../product/workflows.md) açıklanır.

API durum kodları [sözleşmede](../api/contract.md), `ResearchService` ve `ResearchWorker` sorumlulukları [Class görünümünde](class-diagram.md), iş seçimi gerekçesi [ADR 0004'te](../architecture/adr/0004-background-jobs.md) tutulur.

# UC-01 araştırma sıra diyagramı

Durum: M1 davranış tasarımı. Diyagram, [kullanım senaryosunun](use-cases.md) başlatma, işleme ve sonucu okuma adımlarını gösterir. Oturum ve girdi hatalarının ayrıntıları kullanım senaryosu metnindedir.

![Ajans kullanıcısı, API, araştırma servisi, PostgreSQL, iş dağıtıcı ve worker arasındaki UC-01 mesajları](diagrams/research-sequence.svg)

[Düzenlenebilir UML kaynağı](diagrams/research-sequence.puml)

- **Kabul isteği senkron.** Kullanıcı yanıt almadan önce yetki, girdi ve kota doğrulanır. Aynı istek eşzamanlı gelirse atomik kabul işlemi istek anahtarı benzersizliğini ve içerik karşılaştırmasını korur.
- **B3 ve B4 doğrulaması.** PostgreSQL kabul adımı gerçek yerel Auth ile sınanır. B4 formu `POST /api/v1/analysis-runs` ile bu işleme bağlanır ve kabul edilen kaydın ayrıntısını açar. İş dağıtımı B5'te bağlanır. [ADR 0026](../architecture/adr/0026-atomic-research-admission.md) · [ADR 0027](../architecture/adr/0027-workspace-forms-boundary.md)
- **Araştırma asenkron.** B5 yerel işleyicisi kayıtlı işi alır. Çalışma alanını ve geçerli iş denemesini kontrol edip B2 puanı, gözlemler ve kullanılan hakkı tek işlemde kaydeder. [ADR 0028](../architecture/adr/0028-local-fixture-research-worker.md)
- **Sonuç ayrı istekle okunur.** Kullanıcı iş sürerken veya kısmen tamamlandığında durumu açabilir. İptal ve silme sınırları [durum akışlarında](../product/workflows.md) açıklanır.

API durum kodları [sözleşmede](../api/contract.md), `ResearchService` ve `ResearchWorker` sorumlulukları [Class görünümünde](class-diagram.md), iş seçimi gerekçesi [ADR 0004'te](../architecture/adr/0004-background-jobs.md) tutulur.

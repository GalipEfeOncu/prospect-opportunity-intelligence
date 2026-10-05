# Risk kaydı

2026-10-05; tahmini etki sınıfları, ölçülmüş olasılık değil. Sahip: proje yürütücüsü.

- **R1 / high / açık:** yanlış olgu/satın alma niyeti. Kontrol: provenance, unknown ayrımı, deterministik puan, human held-out eval. M2 gate.
- **R2 / high / açık:** kaynak lisansı/kişisel veri/aktarım. Kontrol: source register ve D-02/D-06; ilgili live flag kapalı.
- **R3 / high / açık:** SSRF ve prompt injection. Kontrol: safe transport/egress, inert parse, tools kapalı; deterministic adversarial fixtures. M2 gate.
- **R4 / high / açık:** tenant sızıntısı veya silinen verinin geri yazılması. Kontrol: RLS/composite FK/tombstone/fencing; M3 öncesi negatif test.
- **R5 / high / açık:** tekrar iş/harcama patlaması. Kontrol: outbox/idempotency/reservation/total attempt budget/kill flag. Tutar onaysız live yok.
- **R6 / medium / açık:** talep var sanıp kapsam büyütmek. Kontrol: M3 gerçek ikinci kullanım, M4 gerçek ödeme; CV başarısı ticari kanıt diye kullanılmaz.
- **R7 / high / açık:** satıcı kabulü/vergi belirsizken tahsilat. Kontrol: M4 D-04/D-05; MoR yerel yükümlülüğü çözdü varsayılmaz.
- **R8 / medium / açık:** kullanıcı agent kodunu anlayamıyor. Kontrol: her işte kısa açıklama+öğrenme kaydı; öğretme kanıtı kullanıcı anlatımı, otomatik “öğrendi” işareti yok.
- **R9 / medium / açık:** kapsam/UI aşırılığı. Kontrol: tek hizmet, tek ana iş akışı, ayrı ayarlar, M1 dar ekran/görev testi.
- **R10 / medium / açık:** akademik sonuç/yenilik abartısı ve test sızıntısı. Kontrol: önceden yazılı protokol, baseline/split, başarısız sonuçlar ve AI katkı beyanı.

Risk kapanışı yalnız ilgili kanıt/komut/rapor linkiyle; şu an tasarım önlemleri var, uygulanmış kontroller yok.

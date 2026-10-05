# AI katkı ve insan doğrulama kaydı

## 2026-10-05 — Temel yeniden düzenleme

- İnsan: ürün vizyonu, iki kullanım modu, CV/öğrenme/akademik/ticari amaçlar, profesyonel UI ve sade anlatım beklentisini tanımladı; yönü onayladı.
- Agent: mevcut belgeleri inceledi, resmi kaynakları araştırdı, kapsam/mimari/ADR/deney/UI/öğrenme belgelerini düzenledi ve belge kontrollerini hazırladı.
- İnsan tarafından henüz yapılmayan: model çıktısı etiketleme, UI kullanım testi, kod kavrayış gösterimi, müşteri araştırması, muhasebe görüşü.
- Uygulama/deney: uygulama kodu veya model benchmark sonucu yok. Belge doğrulaması uygulama testi değildir.

Her uygulama değişikliğinde tarih, görev, agent katkısı, insan incelemesi, komut/sonuç, hatalar ve düzeltmeler eklenir. Gizli chain-of-thought değil; gözlemlenebilir karar/işlem/çıktı kaydı tutulur. Kurumun AI beyan kuralı bu genel şablona üstün gelir.

## 2026-10-05 — GitHub hazırlığı

- İnsan: GitHub deposunun oluşturulmasını istedi; kaynak görünürlüğünü ve web ürün biçimini sordu.
- Agent: resmi GitHub kaynaklarını kontrol etti, private repo oluşturdu, ADR0019, CI, PR/öğrenme belgelerini hazırladı; ayar ve komut sonuçları operasyon kaydında.
- İnsan bağımsız kod incelemesi veya kavrayış doğrulaması yapılmadı. Çalışan uygulama ve deployment yok.

# 2026-12-10 — Ders için UML, ADR ve belge altyapısı

- Aşama / ilgili iş: M0 tasarım paketi. Sonraki uygulama işi M1 B1.
- Durum: Tasarım belgeleri, çizim kaynakları ve görseller hazır. Belge ve çizim kontrolleri doğrulandı. Uygulama kabul testleri planlandı.

## Ne değişti?

[Tasarım dizini](../../design/README.md) UC-01 senaryo metnini, üç UML görünümünü, kabul koşullarını ve beklenen testleri bağlıyor. [ADR 0022](../../architecture/adr/0022-versioned-uml.md) çizim biçiminin nedenini kaydediyor. Windows'ta ADR'lerin dosya adı ve klasör konumu işletim sisteminin yol kurallarına göre denetleniyor. [Araç araştırması](../../engineering/skills-and-tools.md) kullanılan ve M1'de değerlendirilecek seçenekleri belgeliyor.

## Yeni kavram

PlantUML, metin halinde yazılan modeli çizime dönüştürür. Prospect'te `.puml` dosyaları değişiklikleri Git üzerinde incelemeyi, SVG önizlemesi aynı modeli GitHub veya sunumda açmayı sağlar. [Sözlük](../glossary.md)

## Veri nasıl akıyor?

Ajans kullanıcısı bir teklif sürümü ve pazar seçer. Yetkili istek kabul edilirse kota, araştırma ve iş kaydı tek veri tabanı işleminde oluşur. İş arka planda örnek adayları incelemeyi sürdürürken kullanıcı kayıtlı durumu okuyabilir. Aynı isteğin tekrarı var olan araştırmaya döner. [Sıra diyagramı](../../design/research-sequence.md)

## Neden böyle?

PlantUML, dersin üç görünümünü aynı yazım biçimiyle sunar. Kaynak ve SVG aynı değişiklikte güncellenir. Şimdiki mimari genel görünüm için GitHub'da doğrudan açılan Mermaid yeterli. [Karar gerekçesi](../../architecture/adr/0022-versioned-uml.md)

## Nasıl kontrol edildi?

- `node --check scripts/check-docs.mjs`, `node scripts/check-docs.mjs` ve `git diff --check` çıkış kodu 0. 22 ADR tarandı. Geçersiz durum ve eksik karar bölümü içeren yalıtılmış örnek beklenen 1 koduyla reddedildi.
- [Tasarım dizinindeki PlantUML komutlarıyla](../../design/README.md) üç kaynak için sözdizimi, SVG ve PNG üretimi çıkış kodu 0. PNG görselleri incelendi. Ayrı klasöre üretilen üç SVG'nin özeti Git'teki dosyalarla eşleşti.
- Skill Creator `quick_validate.py .agents/skills/prospect-design-sync` çıkış kodu 0. İnceleme, becerinin biçimini ve başvurulan dosya yollarını doğruladı. Uygulama davranışını doğrulayacak testler M1'de çalışacak.

## Sunumda anlatabilirsin

"Kullanıcının hedefini bir kullanım senaryosunda, sistemin sorumluluklarını sınıf diyagramında ve araştırmanın mesaj sırasını sıra diyagramında gösteriyoruz. Araştırmayı arka planda yapma kararını ADR ile açıklıyor, aynı istekte tek kota rezervasyonu beklediğimizi test planına bağlıyoruz."

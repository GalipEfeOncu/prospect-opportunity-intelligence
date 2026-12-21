# ADR 0022: UML kaynaklarını depoda sürümle

- Status: accepted
- Date: 2026-12-10
- Owner: proje yürütücüsü
- Scope: mimari ve ders belgelerinin üretimi. ADR 0012 ve ADR 0019'u tamamlar.

## Context

YMH 311 dersinde aynı kullanım senaryosunun Use Case, Class ve Sequence görünümleri karşılaştırılacak. GitHub'da değişiklikleri satır düzeyinde inceleyebilmek ve diyagramları sunumda çevrimdışı açabilmek gerekiyor. Depodaki mevcut mimari akış Mermaid ile belgeleniyor.

## Options considered

- Mermaid ile devam et. GitHub Markdown'da doğrudan görünür ve kurulum maliyeti düşüktür. Dersin aktör ve sistem sınırı gösterimi için bir akış diyagramı uyarlaması gerekir.
- Görsel düzenleyiciden yalnız çizim çıktısı sakla. Sunuma eklemek kolaydır. Metin düzeyinde değişiklik incelemesi ve yeniden üretim daha zordur.
- Üç UML görünümünü PlantUML metniyle oluşturup önizlemeyi yanında sürümle. Tek biçimle ders notasyonunu gösterir. Kaynak ve önizlemenin güncel tutulması gerekir.

## Decision

Use Case, Class ve Sequence kaynakları için `.puml`, GitHub'daki önizlemeler için aynı isimde `.svg` kullan. Kaynak metin esas alınır. Düzenleme yapılan diyagramın önizlemesini aynı işte yeniden üret. Mevcut mimari Mermaid görünümü kendi görevini sürdürür.

Yerel üretim için PlantUML MIT 1.2026.10 kullanılır. Use Case diyagramı Graphviz yerleşimini, Class diyagramı Smetana'yı kullanır. Doğrulanan ortam Temurin 21.0.13.1+2 ve Graphviz 2.44.1. Diyagramlar yerel SANDBOX profiliyle işlenir. Resmî JAR özeti ve üretim komutu [tasarım dizininde](../../design/README.md) kayıtlıdır. Oluşturma araçları uygulama ya da belge CI bağımlılığı olarak eklenmez.

## Consequences

UML kaynakları metin olarak incelenir ve SVG'ler GitHub ya da sunumdan açılır. Diyagramı düzenleyen kişi yerel üretim aracına ihtiyaç duyar. Yazı tipi veya Java ortamı yerleşimi küçük ölçüde değiştirebilir. Belge CI bağlantıları ve ADR yapısını, yerel PlantUML kontrolü diyagram sözdizimini doğrular.

## Rollback

Diyagram kaynaklarını ve önizlemeleri birlikte son doğrulanmış commit'e döndür. Yazım biçimi değişirse güncel bağlam ve seçenekleri yeni ADR'de kaydet.

## Revisit trigger

Ders başka bir yazım biçimi isterse, yerel üretim güvenlik/bakım engeline dönüşürse veya kaynak ile görseller tekrar tekrar ayrışırsa kararı gözden geçir.

## Evidence

[GitHub diyagram desteği](https://docs.github.com/en/get-started/writing-on-github/working-with-advanced-formatting/creating-diagrams) · [PlantUML sürümü ve MIT paketi](https://github.com/plantuml/plantuml/releases/tag/v1.2026.10) · [Smetana](https://plantuml.com/smetana02) · [Güvenlik profilleri](https://plantuml.com/security) · [Temurin sürümü](https://github.com/adoptium/temurin21-binaries/releases/tag/jdk-21.0.13.1%2B2)

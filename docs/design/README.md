# Prospect tasarım dizini

Bu dizin M1 için hedeflenen tasarımı gösterir. UML kaynakları ve önizlemeleri hazırdır. Uygulama davranışı [M1 iş sırası](../product/implementation-backlog.md) kapsamında doğrulanacak.

| Kullanım | Kaynak |
| --- | --- |
| Kullanıcının hedefi ve sistem sınırı | [Use Case diyagramı ve UC-01 metni](use-cases.md) |
| Nesnelerin sorumlulukları ve ilişkileri | [Class diyagramı ve tasarım gerekçesi](class-diagram.md) |
| Hangi problem için hangi kalıp ve SOLID ilkesi | [UC-01 tasarım kalıpları ve SOLID](patterns-and-solid.md) |
| Araştırmanın çağrı, yanıt ve arka plan akışı | [Sequence diyagramı](research-sequence.md) |
| Gereksinim, karar ve beklenen kontrol | [İzlenebilirlik tablosu](../testing/research-traceability.md) |
| Ekran ve bileşen davranışı | [Etkileşim şartnamesi](experience-spec.md), [tasarım yönü](../../DESIGN.md) |
| Ders konusu, sayfa referansı ve teslim sınırı | [Ders rehberi](../academic/course-and-capstone.md) |

## Bir değişikliği nereye yazıyoruz?

- Kullanıcıya verilen söz ve kabul koşulları [ürün kapsamına](../product/mvp.md) yazılır. API, veri modeli ve ekran şartnamesi kendi ayrıntılarının kaynağıdır.
- Alternatifleri olan sistem kapsamındaki karar [ADR dizinine](../architecture/adr/README.md) girer. Kararın sonucu ilgili modele ve doğrulama planına işlenir.
- Bir davranış değiştiğinde etkilenen senaryo, UML görünümü ve doğrulama satırı birlikte incelenir. Tamamlanan kontrolün sonucu [test stratejisindeki kayıt düzenine](../testing/strategy.md) göre eklenir. Ders rehberi bu sayfalara bağlantı verir.

## UML çizimlerini güncelle

`diagrams/` altındaki `.puml` dosyalarını düzenle. Aynı isimli SVG'leri yeniden üret ve kaynakla birlikte commit et. Görsel önizlemede metinleri, okları, sınıf çokluklarını ve sayfa genişliğini kontrol et. [ADR 0022](../architecture/adr/0022-versioned-uml.md)

Kökte aşağıdaki komutlar çalışır. `plantuml-mit-1.2026.10.jar` yerine JAR'ın bulunduğu yolu ver. Doğrulanan ortam Temurin 21.0.13.1+2, [PlantUML MIT 1.2026.10](https://github.com/plantuml/plantuml/releases/tag/v1.2026.10) ve Windows paketindeki Graphviz 2.44.1. PlantUML paketinde Graphviz bulunmayan ortamda Use Case diyagramını üretmek için yerel `dot` gerekir. [Graphviz kurulumu](https://plantuml.com/graphviz-dot)

```sh
java "-DPLANTUML_SECURITY_PROFILE=SANDBOX" -jar plantuml-mit-1.2026.10.jar -charset UTF-8 -checkonly "docs/design/diagrams/*.puml"
java "-DPLANTUML_SECURITY_PROFILE=SANDBOX" -jar plantuml-mit-1.2026.10.jar -charset UTF-8 -nometadata -tsvg "docs/design/diagrams/*.puml"
node scripts/check-docs.mjs
```

Resmî `plantuml-mit-1.2026.10.jar` SHA-256 değeri `30a66b81a16127fd3ec560992f31964fe9ae3f1233c614ef4558a4558a21489e`. PlantUML yalnız depodaki kaynak metinleri işler. Yazı tipi ve grafik ortamı görsel boyutları etkileyebilir. [Komut satırı seçenekleri](https://plantuml.com/command-line)

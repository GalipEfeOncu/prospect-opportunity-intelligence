# Prospect için beceriler ve araçlar

Kaynaklar 2026-12-10 ve 2026-12-11 tarihlerinde kontrol edildi. Beceri, tekrarlanan işi nasıl yürüteceğimizi tarif eder. Araç o işi yürütür. Depo çalışma düzeni [AGENTS.md](../../AGENTS.md), ekran ve tasarım becerileri aşağıdaki tabloda yer alır. [OpenAI depo içi beceri örnekleri](https://developers.openai.com/blog/skills-agents-sdk/)

## Bu aşamada kullanılanlar

| Beceri veya araç | Prospect'teki karşılığı |
| --- | --- |
| [Prospect tasarım belgelerini eşleştirme](../../.agents/skills/prospect-design-sync/SKILL.md) | UML, ADR ve gereksinim-test tablosu değiştiğinde ilgili kaynakları bulur. Depoyla birlikte sürümlenir. Standart `SKILL.md` biçimi kullanır. |
| [Prospect UI](../../.agents/skills/prospect-ui/SKILL.md) | Araştırma satırları, kanıt ve puan ilişkisi, Türkçe form durumları ve ayrı Ayarlar için projeye özgü görsel kararları yönlendirir. |
| PDF ve OpenAI Docs becerileri | PDF becerisi ders notlarındaki şekil ve sayfa referanslarının incelenmesinde, OpenAI Docs becerisi Codex özelleştirme kaynaklarının kontrolünde kullanıldı. |
| PlantUML ve mevcut Mermaid | Use Case, Class ve Sequence için depoda sürümlü PlantUML. Mimari genel görünüm mevcut Mermaid akışında kalır. [ADR 0022](../architecture/adr/0022-versioned-uml.md) · [GitHub çizim desteği](https://docs.github.com/en/get-started/writing-on-github/working-with-advanced-formatting/creating-diagrams) |
| Git ve GitHub Actions | Küçük commit, rutin işte doğrudan `main` push'u ve Actions belge kontrolü. İnceleme gerektiğinde PR kullanılabilir. Belgelerin yolu, ADR bölümleri ve runtime pinleri mevcut Node aracıyla kontrol edilir. [GitHub çalışma düzeni](../operations/github-workflow.md) |

## Uygulama işine bağlı seçenekler

| İş | Aday ve seçim ölçütü |
| --- | --- |
| B3 yerel şema ve veri erişimi | Supabase'in `supabase-postgres-best-practices` becerisi şema, eşzamanlılık ve satır bazlı yetki için kaynak olarak incelenebilir. İlk değer ölçütü, planlanan iki sentetik çalışma alanı testinin kurulabilmesi. `pgTAP`, ilişkisel kısıt ve satır yetkilerini doğrudan yerel PostgreSQL'de doğrulamak için değerlendirilebilir. [Supabase becerileri](https://github.com/supabase/agent-skills) · [Veri tabanı testleri](https://supabase.com/docs/guides/local-development/testing/overview) |
| B4–B7 çalışan ekran ve erişilebilirlik | Depodaki Playwright Test ana kullanıcı akışını masaüstü ve 390 pikselde çalıştırır. Playwright CLI ayrı bir tarayıcı gezintisi ve görsel denetim aracıdır. [Playwright emülasyonu](https://playwright.dev/docs/emulation) · [Playwright CLI](https://playwright.dev/agent-cli/installation) |

### UI becerisi seçimi

Impeccable tasarım incelemesi ve görsel düzeltme komutları sağlar. Anthropic'in frontend-design becerisi briefe özgü tipografi, yerleşim ve görsel dil seçimine odaklanır. [Impeccable](https://github.com/pbakaus/impeccable) · [Anthropic frontend-design](https://raw.githubusercontent.com/anthropics/skills/main/skills/frontend-design/SKILL.md)

Prospect için kısa bir depo becerisi seçildi. Böylece kanıtın kaynağı, puanın kapsamı ve araştırma durumu gibi ürüne özgü kurallar yürürlükteki tasarımdan okunur. Görsel doğrulama mevcut Playwright testleriyle yapılır.

Bu seçenekler iş başlamadan uygulama bağımlılığı olarak eklenmedi. Bir aday gerektiğinde resmî kaynağın seçilen sürümünü, lisansını, hangi dosya ve komutlara ihtiyaç duyduğunu incele. Depo veya yerel sentetik ortamda tek bir gerçek görev üzerinde dene. Uygulama testleri [mevcut doğrulama stratejisine](../testing/strategy.md) göre kaydedilir.

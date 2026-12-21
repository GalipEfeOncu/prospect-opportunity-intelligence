# ADR 0032: Sürümlü taslak düzenleme ve güvenli çıktı

- Status: accepted
- Date: 2026-12-21
- Owner: proje yürütücüsü
- Scope: M1 B6.2. [ADR 0031](0031-evidence-grounded-template-drafts.md) taslak oluşturma ve dayanaklar için geçerlidir.

## Context

Kullanıcı taslağın konusu ve gövdesi üzerinde seçim yapabilmeli. Kaydetme sırasında başka bir sekmedeki değişiklik korunmalı, çıktı anında da dayanakların güncelliği yeniden değerlendirilmelidir.

## Options considered

- Serbest metin kabul edip kanıt ilişkisini bir inceleyene bırakmak. Şablon metni üzerindeki seçimler genişler ve veri tabanı doğrulamasının kapsadığı alan daralır.
- Konu, kapanış ve saklanan kanıt sırası üzerinden düzenlemek. Her saklanan firma cümlesi kayıtlı bir alıntı olarak kalır. Metin seçenekleri tanımlı ifadelerle sınırlanır.

## Decision

Kullanıcı konu ve kapanış seçeneklerini seçer. Veritabanında kayıtlı firma cümlelerini sıralar ya da taslaktan çıkarır. En az bir güncel alıntı ile araştırmanın teklif cümlesi korunur. Düzenleme kaydına metin kopyası yerine şablon seçenekleri ve alıntı konumları gönderilir. Veri tabanı metni tekrar üretir ve tutarlılığını önceki taslaklar dahil doğrular. Yazma mevcut sürümü ister ve başarıda sürümü artırır. Eski sürüm `409` döndürür, ekrandaki seçimler korunur.

Kopyalama ve araştırma bazlı CSV yalnız oturuma ait, yeniden denetlenmiş **Hazır** taslakları verir. CSV çıktısı firma, konu, gövde, teklif sürümü ve sentetik kökenle sınırlıdır. Alanlar kaçışlanır ve formül olarak yorumlanabilecek hücrelerin başına kesme işareti eklenir. Kural indirilen dosyayı kapsar. Seçimde güncel dayanağı olmayan taslak varsa kullanıcı yeniden seçim yapar. [OWASP CSV alanları](https://community.owasp.org/attacks/CSV_Injection)

## Consequences

Kullanıcı dayanakları okuyarak metnin sırasını ve ifadelerini seçebilir. Serbest metin düzenlemesi ileride ayrıca değerlendirilir. Teklif ve gözlem kayıtları sürüm değişse bile korunur ve yeni sağlayıcı çağrısı oluşturulmaz.

## Rollback

Düzenleme ve çıktı eylemlerini kapat. Mevcut sürümleri ve seçimleri koru. Veri tabanı değişikliği için ileri migration kullan.

## Revisit trigger

Serbest metin, canlı veri kaynağı veya araştırmalar arası toplu çıktı gerekirse bu kararı yeniden değerlendir.

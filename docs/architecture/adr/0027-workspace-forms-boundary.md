# ADR 0027: Teklif ve araştırma formlarının sunucu sınırı

- Status: accepted
- Date: 2026-12-11
- Owner: proje yürütücüsü
- Scope: M1 B4 yerel çalışma alanı, teklif formu, araştırma kabulü ve tarayıcı doğrulaması. [ADR 0016](0016-interface-system.md) ve [ADR 0026](0026-atomic-research-admission.md) ile birlikte geçerli.

## Context

Formlar, onaylanan teklifi kaydetmeli ve araştırma isteğini B3 kabul işlemine bağlamalı. Çalışma alanı oturumdan belirlenmeli. Teklif düzenlendiğinde önceki araştırmanın seçtiği sürüm korunmalı. Tarayıcı testi kayıt yaparken kullanılan yerel demo verilerini korumalı.

## Options considered

- Tarayıcıdan doğrudan veri tabanı tablosuna yaz. Kuralları ekranlara dağıtır ve yazma yetkisini genişletir.
- Next.js rotasında girdiyi doğrula, oturumun çalışma alanıyla sınırla ve yazmayı yetkilendirilmiş SQL fonksiyonlarına bırak.

## Decision

Teklif ve araştırma JSON rotaları isteği doğrular. Oturumun yerel Supabase kimliği ve üyeliği kullanılır. Teklif kaydı SQL fonksiyonuyla birlikte ilk sürümü oluşturur. Düzenleme beklenen sürümü denetleyip yeni sürüm ekler. Araştırma formu seçilen teklif sürümünü, hedefi ve analiz tavanını B3 fonksiyonuna geçirir. Ekran aynı içerikle bir gönderimi yeniden denerse istek anahtarını korur.

İş menüsünde Araştırmalar ve Teklifler bulunur. Ayarlar, hesap menüsünden açılır. Tema tercihi çerezde tutulur, arayüz dili Türkçedir. Araştırma kabul edilince gerçek kayıt ve ayrılan hak gösterilir. İşin çalıştırılması ve sonuçları B5 kapsamındadır.

Tarayıcı testleri ayrı ve geçici Supabase projelerinde çalışır. Test çalıştırıcısı yalnızca Docker'ın atadığı `127.0.0.1` portunu kullanır. Normal demo adresi ve dış bağlantı engeli korunur.

## Consequences

Teklif sürümleri kalıcıdır ve kullanıcıya doğrudan tablo yazma izni verilmez. Eski düzenleme ekranı başka bir değişikliği ezmez. Yetki, kota ve tekrar denetimi veri tabanında da yürür.

## Rollback

Yeni ekran rotalarının kullanımı durdurulur. Kaydedilen teklif sürümleri ve araştırmalar korunur. Veri tabanındaki yetki değişikliği gerekiyorsa ileri migration uygulanır.

## Revisit trigger

Yeni hizmet ailesi, birden çok çalışma alanı seçimi, dil çevirisi veya B5 sonuç ve kota uzlaştırması.

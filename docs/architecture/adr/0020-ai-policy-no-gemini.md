# ADR 0020: AI sağlayıcı sınırı ve ücretsiz temel karşılaştırması

- Status: accepted
- Date: 2026-10-07
- Owner: proje yürütücüsü
- Supersedes: [ADR0006](0006-llm-strategy.md)
- Scope: geliştirme kararı; uygulanmış model entegrasyonu değildir.

## Context

Kullanıcı Gemini kullanılmasını kesin olarak istemiyor. Ücretsiz sunum yolu gerçek AI API erişimine bağımlı olmamalı. Önceki iki sağlayıcılı karşılaştırma bu tercihle geçersizleşti.

## Options considered

Önceki çapraz sağlayıcı karşılaştırması (kullanıcı tercihiyle reddedildi); ücretli OpenAI-only demo; deterministik ücretsiz demo + ayrı OpenAI adaptörü; yerel açık ağırlıklı model.

## Decision

Gemini entegrasyonu, benchmarkı ve otomatik fallbacki kapsam dışıdır. M1de örnek HTMLden kurallı çıkarma, gerçek deterministik puan ve kanıta bağlı şablon taslak kullanılacak; şablon çıktısı canlı AI üretimi diye gösterilmez. Model gerektiren fixture yanıtları açıkça simülasyon işaretlidir.

M2 için mevcut OpenAI Responses API / GPT-6 Luna başlangıç adayı korunur; erişim/kalite/uyumluluk entegrasyon öncesi doğrulanır. Karşılaştırma: kurallar-only temel yöntem ile aynı aday/kanıt/rubric üzerinde AI destekli çıkarma; ayrıca şablon taslak ile AI taslak. Başka model eklemek deney için zorunlu değildir. Sayısal puan modelden gelmez. Schema/span/anlam doğrulaması, store:false, tools kapalı ve ücretli otomatik fallback yasağı korunur; store:false sıfır saklama garantisi değildir.

Yerel model zorunlu bağımlılık değildir. Gerçek çevrimdışı AI istenirse ayrı seçim/ADR ve Türkçe kalite, model lisansı, indirme boyutu, RAM/VRAM/gecikme deneyi gerekir. API ücreti olmaması donanım/elektrik maliyetinin olmadığı anlamına gelmez. Bu oturumda yerel model seçilmedi veya kurulmadı.

## Consequences

İnternetsiz demo tekrarlanabilir; AI kalitesi ve gerçek firma kapsaması kanıtlanmaz. Gemini kullanılmaması sağlayıcı çeşitliliğini azaltır; adaptör sınırı korunur. Kullanıcının tercihi model kalitesine ilişkin teknik bir yargı olarak sunulmaz.

## Rollback

Canlı AI bayrağını kapat, demo profilini açıkça seç. Kullanıcı tercihine aykırı eski Gemini politikasına otomatik dönülmez; sağlayıcı politikasının değişmesi yeni açık kullanıcı yönü ve ADR ister.

## Revisit trigger

OpenAI adayının erişim/kalite/maliyet sorunu; gerçek yerel AI talebi; kullanıcı sağlayıcı tercihini değiştirirse. Ücretsiz demo yolu korunur.

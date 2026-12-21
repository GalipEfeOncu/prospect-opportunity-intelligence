# ADR 0006: AI seçimi ve kanıta bağlı üretim

- Status: superseded
- Superseded by: [0020](0020-ai-policy-no-gemini.md) — 2026-10-07; aşağıdaki karar tarihsel kayıttır, güncel uygulama talimatı değildir.
- Date: 2026-10-05
- Owner: proje yürütücüsü
- Scope: geliştirme tasarımı; production/sağlayıcı hesabı onayı değildir.
- History: Önceki öneri 2026-10-05 ürün düzenlemesiyle geliştirme kararı olarak güncellendi; eski metin accepted değildi.

## Context

Türkçe metin çıkarma ve taslak yazma gerekli; puanın model tarafından uydurulması istenmiyor.

## Options considered

Kural-only; GPT-6 Luna; Gemini 3.5 Flash-Lite; büyük model her çağrıda; self-host.

## Decision

M1 fixture adaptörü. M2 başlangıç adayı OpenAI Responses API gpt-6-luna, structured outputs, store:false, tools kapalı. Türkçe deneyde Gemini 3.5 Flash-Lite ile karşılaştır. Üretim kazananı ölçülmedi. Çıkarma ve draft farklı prompt/şemalar; sayısal puan kurallarda. Model yükseltme/otomatik pahalı fallback yok.

## Consequences

JSON doğruluğu olgu doğruluğu değildir: span + anlam kontrolü ve reddetme gerekir. Hesap/model erişimi bilinmiyor. Alias pin değil; model yanıt sürümü ve prompt hash kaydedilir.

## Rollback

LLM flag kapat; kurallar ve kanıt görünümü çalışır, draft kullanılamaz olarak gösterilir.

## Revisit trigger

Türkçe kalite, model erişimi, maliyet, sürüm veya veri koşulu değişince yeniden eval.

## Evidence

[Ürün kapsamı](../../product/mvp.md), [kaynak ve teknoloji araştırması](../../research/implementation-decisions-2026-10-05.md). Ölçüm/hesap onayı henüz yok.

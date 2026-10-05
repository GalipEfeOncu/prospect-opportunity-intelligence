# ADR 0017: Öğrenme ile ticari doğrulamayı ayır

- Status: accepted
- Date: 2026-10-05
- Owner: proje yürütücüsü
- Scope: geliştirme tasarımı; production/sağlayıcı hesabı onayı değildir.
- History: Yeni karar; 2026-10-05 kullanıcı yönlendirmesi kapsamında.

## Context

Eski plan müşteri olmadan tüm geliştirmeyi durduruyordu; kullanıcı CV/okul/öğrenme amaçlarını açıkça ekledi.

## Options considered

Concierge geçmeden hiç kod yok; sınırsız SaaS; aşamalı prototip ve ayrı ticari kapı.

## Decision

M0→M1 sentetik demo→M2 sınırlı teknik deney→M3 kullanıcı pilotu→M4 ödeme→M5 pazar araştırması. İlk üçlü servis zorunluluğu kaldırıldı; tek aile. Taslaklar ilk uçtan uca demoda. Kapsam değişimi kullanıcı tarafından 2026-10-05te yetkilendirildi.

## Consequences

Satış olmasa da öğrenme/sunum yapılır; ticari iddia için müşteri kanıtı hâlâ gerekir.

## Rollback

Ticari yolu durdur, yerel demonstrasyonu koru; geniş kaynakları kapat.

## Revisit trigger

Kullanıcı hedefi veya gerçek pilot sonucu kapsam değiştirirse.

## Evidence

[Ürün kapsamı](../../product/mvp.md), [kaynak ve teknoloji araştırması](../../research/implementation-decisions-2026-10-05.md). Ölçüm/hesap onayı henüz yok.

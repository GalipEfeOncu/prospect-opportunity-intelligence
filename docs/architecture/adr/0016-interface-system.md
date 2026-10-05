# ADR 0016: İş odaklı uygulama düzeni

- Status: accepted
- Date: 2026-10-05
- Owner: proje yürütücüsü
- Scope: geliştirme tasarımı; production/sağlayıcı hesabı onayı değildir.
- History: Yeni karar; 2026-10-05 kullanıcı yönlendirmesi kapsamında.

## Context

Kullanıcı profesyonel, sade, ayarları ayrı UI istiyor.

## Options considered

Chat-only; genel dashboard; araştırma listesi+kanıt paneli.

## Decision

Araştırma çalışma alanı: sol iş menüsü, ortada sonuç listesi, seçili firmada sağ kanıt paneli. Hesap menüsünden ayrı Ayarlar: Profil, Görünüm ve Dil, Çalışma Alanı, Kullanım/Plan, Veri. Tema/dil ana iş menüsüne konmaz. docs/design/experience-spec.md bağlayıcı davranış taslağı.

## Consequences

İş akışı belirgin; görsel tokenlar ilk UI doğrulamasına kadar tasarım önerisi, bitmiş UI değil.

## Rollback

Kullanıcı akışını koruyarak token/bileşen düzenini revize et.

## Revisit trigger

Görev testinde kullanıcı kanıt/seçim/taslak ilişkisini bulamıyorsa.

## Evidence

[Ürün kapsamı](../../product/mvp.md), [kaynak ve teknoloji araştırması](../../research/implementation-decisions-2026-10-05.md). Ölçüm/hesap onayı henüz yok.

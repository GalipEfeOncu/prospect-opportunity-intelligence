# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Yerel uygulama Next.js, TypeScript ve Supabase kullanır. Teknoloji ve ekran kararları [ADR dizininde](docs/architecture/adr/README.md) kayıtlıdır.

## Users

Türkiye'deki küçük ajanslar/bağımsız B2B hizmet satıcıları. Proje yürütücüsü ayrıca sistemi öğrenmek ve okul/yarışma/CV için sunmak istiyor.

## Product Purpose

Teklif → şirket keşfi → doğrulanabilir uygunluk → kişiselleştirilmiş mail taslağı. Sonraki mod: belirli pazar örnekleminde sunulabilir hizmet fırsatlarını karşılaştırmak.

## Positioning

Belirli hizmete bağlı, anlaşılır kanıt ve kısa aday listesi. Bunun benzersiz olduğu veya talebin doğrulandığı iddia edilmiyor.

## Operating Context

Araştırma ve karşılaştırma masaüstünde; sonuç inceleme/düzenleme dar ekranda da kullanılabilir. Ana UI dili Türkçe, ileride İngilizce; dil/tema ayrı tercihler sayfasında. Ürün dili sade, geliştirici jargonu kullanıcı akışına taşınmaz.

## Capabilities and Constraints

İlk aile randevu talebi toplama ve WhatsApp yönlendirmedir. B4 yerel teklif kaydını, araştırma kabulünü ve ayrı Ayarlar ekranını sağlar. Araştırma sonuçları ve taslaklar [sonraki M1 adımlarında](docs/product/implementation-backlog.md) yer alır.

## Brand Commitments

Kullanıcı: profesyonel layout, açık hiyerarşi, tutarlı renkler; klasik AI şablonu ve ana menüye sıkıştırılmış dil/tema istemiyor. Prospect çalışma adı, marka araştırması yapılmadı. Görsel uygulama henüz onaylanmış ekranla doğrulanmadı.

## Evidence on Hand

Yerel ekranlarda sentetik demo işareti görünür. Tarayıcı testlerinin kapsamı [test stratejisinde](docs/testing/strategy.md) kayıtlıdır. Müşteri ve pazar doğrulaması kendi aşamalarında yürütülür.

## Product Principles

Kanıtı görünür tut. Bilinmeyeni saklama. Kullanıcıya karar alanı bırak. Tekrarlı işi azalt. Prototip başarısıyla satış başarısını ayır.

## Accessibility & Inclusion

Mühendislik hedefi WCAG 2.2 AA; henüz uygunluk testi yok. Klavye/odak/etiketler, renk dışı durum işaretleri ve küçük ekran akışı zorunlu.

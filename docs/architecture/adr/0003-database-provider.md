# ADR 0003: PostgreSQL ve Supabase

- Status: accepted
- Date: 2026-10-05
- Owner: proje yürütücüsü
- Scope: geliştirme tasarımı; production/sağlayıcı hesabı onayı değildir.
- History: Önceki öneri 2026-10-05 ürün düzenlemesiyle geliştirme kararı olarak güncellendi; eski metin accepted değildi.

## Context

Kanıt ilişkileri, immutable sürümler ve kullanıcı izolasyonu gerekiyor.

## Options considered

Supabase; Neon + ayrı auth; kendi PostgreSQL sunucusu.

## Decision

PostgreSQL + Supabase Auth/RLS. Yerelde Supabase local stack; versioned SQL migrations ve üretilen DB tipleri. İlk sürümde ayrıca ORM yok; sunucu repository katmanı sorguları toplar. Hosted bölge/sözleşme gerçek veri öncesi doğrulanır.

## Consequences

İlişkisel bütünlük/az servis; RLS SQL öğrenmek gerekir. Başlangıçta pgvector yok.

## Rollback

SQL dump + migration ile PostgreSQL taşı; kimlik sağlayıcı eşlemesini koru.

## Revisit trigger

Bölge/sözleşme uyumsuzluğu, restore sorunu veya ölçülen maliyet.

## Evidence

[Ürün kapsamı](../../product/mvp.md), [kaynak ve teknoloji araştırması](../../research/implementation-decisions-2026-10-05.md). Ölçüm/hesap onayı henüz yok.

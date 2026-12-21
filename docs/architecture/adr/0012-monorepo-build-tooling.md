# ADR 0012: Workspace ve tekrarlanabilir kurulum

- Status: superseded
- Date: 2026-10-05
- Owner: proje yürütücüsü
- Superseded by: [ADR 0024](0024-local-web-foundation.md)
- Scope: geliştirme tasarımı; production/sağlayıcı hesabı onayı değildir.
- History: Önceki öneri 2026-10-05 ürün düzenlemesiyle geliştirme kararı olarak güncellendi; eski metin accepted değildi.

## Context

Web/domain/provider/eval aynı sözleşmeleri paylaşır.

## Options considered

pnpm workspace; tek paket; Nx/Turbo; ayrı repolar.

## Decision

pnpm workspace, Node 24.21.0, pnpm 12.9.1. Tam sürümler, lockfile, frozen install; CI runtime aynı. Şimdilik Turbo/Nx yok. Runtime güncellemeleri güvenlik/uyumluluk kontrolü ve bu ADR revizyonuyla yapılır.

## Consequences

Yereldeki Node ve registrydeki pnpm doğrulandı; dependency/app build uyumluluğu M1de ölçülecek.

## Rollback

Manifest/lockfileı önceki doğrulanmış sürüme birlikte döndür.

## Revisit trigger

Güvenlik yaması, destek ömrü veya ölçülmüş build darboğazı.

## Evidence

[Ürün kapsamı](../../product/mvp.md), [kaynak ve teknoloji araştırması](../../research/implementation-decisions-2026-10-05.md). Ölçüm/hesap onayı henüz yok.

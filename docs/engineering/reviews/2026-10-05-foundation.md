# M0 temel düzenleme kontrolü — 2026-10-05

## Kapsam ve sonuç

Ürün/geliştirme belgeleri yeniden düzenlendi. M0 belge kapısı tamamlandı; M1 uygulama başlamadı. Tasarım kararı ile çalışan/test edilmiş ürün ayrıldı. Bağımsız ikinci reviewer kullanılmadı; bu agentın tutarlılık kontrolüdür.

## Düzeltilen başlıca çelişkiler

- CV/öğrenme amacı varken tüm kodu müşteri doğrulamasına bağlayan eski kapı kaldırıldı.
- Üç şablon zorunluluğu tek hizmet ailesine indirildi; keşif ve mail taslakları ana akışta korundu.
- Puan olasılık olmaktan ayrıldı; unknown/karşı kanıt/eşdeğer çözüm ve eksik sonuç davranışı yazıldı.
- RLSyi kapatmayı geri dönüş yolu sayan eski öneri çıkarıldı; erişimi kapat/sıkılaştır yolu getirildi.
- Vercel Hobby ticari varsayımı düzeltildi; Brave storage rights ve ödeme/yerel vergi ayrımı açık kapı oldu.
- İdempotency/outbox/kota ve cancel/delete yarışları API/veri modeline eklendi.
- Agent anlatımı, öğrenme/akademik kayıtlar ve ayrı uygulama ayarları tanımlandı.

## Kontroller

İlk `node scripts/check-docs.mjs`: exit 0, 77 Markdown / 118 local path link / 18 ADR / runtime pins. Son içerik geçişi: exit 0, 80 Markdown / 121 local path link / 18 ADR; MEMORY kapanışı sonrası aynı sayılarla exit 0 doğrulandı.
`node --check scripts/check-docs.mjs`: exit 0.
`npm exec --yes --package=pnpm@12.9.1 -- pnpm install --lockfile-only --ignore-scripts`: exit 0.
`npm exec --yes --package=pnpm@12.9.1 -- pnpm install --lockfile-only --frozen-lockfile --ignore-scripts`: exit 0; 5 workspace. Bu bağımlılıksız iskelet lockfile kontrolüdür, uygulama kurulumu/buildi değil.
Npm, pnpmye özgü `.npmrc` alanı `strict-peer-dependencies` için uyarı verdi; pnpm işlemleri başarılı. Ayar pnpm için korunuyor.
Bir geçici Python belge-yazım komutu apostrof nedeniyle SyntaxError ile exit 1 verdi; derleme aşamasında olduğundan dosya yazmadı. Düzeltilen komut exit 0 ile tamamlandı.

## Yapılmayanlar

Uygulama lint/typecheck/test/build, UI screenshot/a11y, DB migration/restore, model benchmark, gerçek firma toplama, müşteri görüşmesi, hesap/KYC/ödeme, deployment/commit/push yok. GİB sayfa gövdesi/rehberi okunamadığından vergi istisnası hükmü verilmedi. Paket lisans/advisory doğrulaması M1de eklenecek gerçek dependency sürümlerine bağlı.

## Geri dönüş

Başlangıçta commit yoktu. Bu yüzden git restore geri dönüş sağlamaz. Düzenleme öncesi kaynaklar `/tmp/prospect-before-alignment-836mi_kq/workspace.tar.gz` ve hash manifestinde saklandı; geçici yedek kalıcı sürümleme yerine geçmez. Geri dönüşte yeni dosyalar exact değişim listesiyle karşılaştırılır, ilgisiz dosyalar silinmez. Önceki MEMORY logları korundu. Dış kaynak/servis değişmedi.

`git diff --check`: exit 0 ancak repo untracked olduğu için tek başına kapsamlı kanıt değildir. Bu nedenle başlangıç tar yedeğiyle her değişen dosyada `git diff --no-index --check` ve doğrudan trailing-whitespace kontrolü yapıldı: 82 dosya, 0 silinen dosya, 0 tanı; wrapper exit 0. İlk wrapper `--no-index` normal fark exit 1ini hata saydı (diagnostic yoktu); sınıflandırma düzeltildi.

## Exact dosya listesi

- `.nvmrc`
- `AGENTS.md`
- `CHANGELOG.md`
- `CONTRIBUTING.md`
- `DESIGN.md`
- `MEMORY.md`
- `PRODUCT.md`
- `README.md`
- `agent-prompts/README.md`
- `agent-prompts/master-orchestrator.md`
- `agent-prompts/phase-0-charter.md`
- `agent-prompts/phase-1-market.md`
- `agent-prompts/phase-2-product-validation.md`
- `agent-prompts/phase-3-stack-cost.md`
- `agent-prompts/phase-4-architecture-review.md`
- `agent-prompts/phase-5-bootstrap.md`
- `agent-prompts/phase-6-vertical-slice.md`
- `agent-prompts/phase-7-eval-hardening.md`
- `agent-prompts/phase-8-beta-launch.md`
- `apps/web/README.md`
- `docs/START-HERE.md`
- `docs/academic/README.md`
- `docs/academic/ai-contribution-log.md`
- `docs/academic/evaluation-protocol.md`
- `docs/academic/references.md`
- `docs/academic/report-outline.md`
- `docs/academic/results/README.md`
- `docs/api/contract.md`
- `docs/architecture/adr/0001-web-framework.md`
- `docs/architecture/adr/0002-backend-framework.md`
- `docs/architecture/adr/0003-database-provider.md`
- `docs/architecture/adr/0004-background-jobs.md`
- `docs/architecture/adr/0005-scraping-strategy.md`
- `docs/architecture/adr/0006-llm-strategy.md`
- `docs/architecture/adr/0007-deployment.md`
- `docs/architecture/adr/0008-auth.md`
- `docs/architecture/adr/0009-multi-tenancy.md`
- `docs/architecture/adr/0010-observability.md`
- `docs/architecture/adr/0011-analytics.md`
- `docs/architecture/adr/0012-monorepo-build-tooling.md`
- `docs/architecture/adr/0013-evidence-scoring-contract.md`
- `docs/architecture/adr/0014-discovery.md`
- `docs/architecture/adr/0015-billing-entitlements.md`
- `docs/architecture/adr/0016-interface-system.md`
- `docs/architecture/adr/0017-dual-track-gates.md`
- `docs/architecture/adr/0018-retention.md`
- `docs/architecture/adr/README.md`
- `docs/architecture/system-design.md`
- `docs/commercial/billing-and-launch.md`
- `docs/commercial/quotas.md`
- `docs/data-sources/source-register.md`
- `docs/database/data-model.md`
- `docs/design/experience-spec.md`
- `docs/engineering/reviews/2026-10-05-foundation.md`
- `docs/engineering/risk-register.md`
- `docs/engineering/technical-debt.md`
- `docs/learning/README.md`
- `docs/learning/glossary.md`
- `docs/learning/session-template.md`
- `docs/learning/sessions/2026-10-05-foundation.md`
- `docs/operations/deployment-backups.md`
- `docs/operations/observability-cost.md`
- `docs/operations/runbooks/provider-outage.md`
- `docs/product/decisions.md`
- `docs/product/implementation-backlog.md`
- `docs/product/mvp.md`
- `docs/product/project-brief.md`
- `docs/product/roadmap.md`
- `docs/product/scoring.md`
- `docs/product/validation-plan.md`
- `docs/product/workflows.md`
- `docs/research/archive/market-analysis-2026-10-05-initial.md`
- `docs/research/implementation-decisions-2026-10-05.md`
- `docs/research/market-analysis.md`
- `docs/security/data-privacy-policy.md`
- `docs/security/threat-model.md`
- `docs/testing/strategy.md`
- `package.json`
- `packages/domain/README.md`
- `packages/evaluation/README.md`
- `packages/providers/README.md`
- `pnpm-lock.yaml`
- `scripts/check-docs.mjs`

Son bütünlük kontrolü: 83 değişen/eklenen dosya, başlangıç dosyalarından 0 silinen, eski MEMORY session logları aynen korunmuş, whitespace/final-newline kontrolü exit 0.

# Mimari karar kayıtları (ADR)

ADR, “ne seçtik, neden, bedeli ne, ne zaman değiştireceğiz?” kaydıdır. `accepted` mevcut geliştirme kararını ifade eder; uygulanmış, benchmark kazanmış veya ticari onaylı demek değildir. Eski 0001–0012 kayıtları öneriydi; bu düzenlemede gerekçeleriyle kabul edildi. Kabul edilmiş kararı değiştirirken yeni ADR ekle, eskiyi `superseded` yap ve karşılıklı link ver.

- [0001 — Web framework](0001-web-framework.md)
- [0002 — Modüler monolit](0002-backend-framework.md)
- [0003 — PostgreSQL ve Supabase](0003-database-provider.md)
- [0004 — Uzun işler](0004-background-jobs.md)
- [0005 — Güvenli sayfa toplama](0005-scraping-strategy.md)
- [0006 — AI seçimi ve kanıta bağlı üretim](0006-llm-strategy.md)
- [0007 — Yerel, demo ve ticari ortamlar](0007-deployment.md)
- [0008 — Kimlik ve yetki](0008-auth.md)
- [0009 — Tenant izolasyonu](0009-multi-tenancy.md)
- [0010 — İzleme ve gider defteri](0010-observability.md)
- [0011 — Minimal ürün ölçümü](0011-analytics.md)
- [0012 — Workspace ve tekrarlanabilir kurulum](0012-monorepo-build-tooling.md)
- [0013 — Kanıt ve uygunluk sözleşmesi](0013-evidence-scoring-contract.md)
- [0014 — Sınırlı aday keşfi](0014-discovery.md)
- [0015 — Ödeme ile kullanım hakkını ayır](0015-billing-entitlements.md)
- [0016 — İş odaklı uygulama düzeni](0016-interface-system.md)
- [0017 — Öğrenme ile ticari doğrulamayı ayır](0017-dual-track-gates.md)
- [0018 — Saklama ve silme](0018-retention.md)

- [0019 — Private GitHub ve CI](0019-github-private-source-ci.md)

- [0020 — AI sağlayıcı sınırı (0006 yerine)](0020-ai-policy-no-gemini.md)
- [0021 — Ücretsiz yerel demo ve ticari profil (0007 yerine)](0021-zero-provider-cost-demo.md)
- [0022 — UML kaynaklarını depoda sürümle](0022-versioned-uml.md)
- [0023 — Tek geliştiriciyle doğrulanan commit'leri main'e gönder (0019 yerine)](0023-solo-main-workflow.md)
- [0024 — M1 B1 yerel web temeli ve araç zinciri (0012 yerine)](0024-local-web-foundation.md)
- [0025 — Teklif sürümü ve puanlama girdileri](0025-domain-scoring-inputs.md)
- [0026 — Araştırma kaydı ve kota rezervasyonunu birlikte oluştur](0026-atomic-research-admission.md)
- [0027 — Teklif ve araştırma formlarının sunucu sınırı](0027-workspace-forms-boundary.md)
- [0028 — Yerel örnek araştırma işleyicisi ve kanıt kaydı](0028-local-fixture-research-worker.md)
- [0029 — Ekip devri ve birleştirme öncesi inceleme (0023 yerine)](0029-team-handoff-review-workflow.md)
- [0030 — Herkese açık kaynak deposu ve main kuralları](0030-public-source-and-main-rules.md)
- [0031 — Kanıta dayalı yerel şablon taslağı](0031-evidence-grounded-template-drafts.md)

Şablon: [000-template](000-template.md). Her karar ilgili product/API/schema/güvenlik belgelerine yansır. Araştırma ile çalışma sonucu ayrı kayıt edilir.

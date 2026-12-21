# 2026-12-16 — Public depo ve dal koruması

- Aşama / ilgili iş: M1 B5, GitHub depo yayını ve katkı düzeni.
- Durum: görünürlük ve GitHub ayarları uygulandı ve doğrulandı. Belge değişiklikleri ekip incelemesine sunuldu.

## Ne değişti?

GitHub deposu herkese açıldı. [README](../../../README.md) yerel demo ve mimariyi, [katkı rehberi](../../../CONTRIBUTING.md) hata ve öneri iş akışını, [güvenlik politikası](../../../SECURITY.md) özel bildirim yolunu açıklıyor. Teknik karar [ADR 0030'da](../../architecture/adr/0030-public-source-and-main-rules.md).

## Yeni kavram

Dal koruması, `main` gibi bir dalı değiştirmek için sunucunun uyguladığı koşullardır. Prospect iki Actions kontrolünü PR'da bekler. Ekip sonucu inceleyip birleştirmeye karar verir.

## Veri nasıl akıyor?

Katkı dalı → taslak PR → belge ve uygulama kontrolleri → ekip incelemesi → squash ile `main`. Dış katkıcıların fork PR'larında GitHub Actions, ekip yetkilisinin çalıştırma onayını bekler.

## Neden böyle?

Mevcut Git ve PR geçmişi, çalışmanın nasıl ilerlediğini gösterir. Herkese açık bir depo ziyaretçiye yerel demoyu ve tasarım kararlarını inceleme olanağı verir. Birleştirme kuralları ortak dalda zorunlu kontrolleri korur. [GitHub çalışma düzeni](../../operations/github-workflow.md)

## Nasıl kontrol edildi?

- `gitleaks git --redact=100 --log-opts=--all` (exit 0). İndirilen PR başlarıyla birlikte 28 commit tarandı, bulgu çıkmadı.
- `gitleaks dir --redact=100` (exit 0). Erişilebilen 19 Actions çalışmasının logları ve Issue/PR metinleri tarandı, bulgu çıkmadı.
- `node scripts/check-docs.mjs` ve `git diff --check` (exit 0). Belge ve yerel bağlantılar doğrulandı.
- Oturumsuz GitHub API isteği depoyu `public` olarak döndürdü. Yönetim API'si aktif dal kurallarını, güvenlik ve fork Actions ayarlarını geri okudu.

## Sunumda anlatabilirsin

Projede herkes kodu ve mimari kararları inceleyebilir. `main`e alınacak değişiklikler PR üzerinden geçer ve iki otomatik kontrolün başarılı olması gerekir.

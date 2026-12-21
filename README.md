# Prospect

[![Repository checks](https://github.com/GalipEfeOncu/prospect-opportunity-intelligence/actions/workflows/docs.yml/badge.svg?branch=main)](https://github.com/GalipEfeOncu/prospect-opportunity-intelligence/actions/workflows/docs.yml)

Prospect, küçük ajanslar ve bağımsız B2B hizmet sağlayıcıları için kanıta dayalı bir firma araştırma prototipi. Bir hizmet teklifinden yola çıkar, örnek adayları sürümlenmiş kurallarla puanlar ve her puan katkısını dayandığı gözleme bağlar.

**Yerel demo · M1 B6.2** — örnek hesap, teklif sürümleri, yerel araştırma, aday sıralaması ve kanıt paneli. Taslağın konusu, kapanışı ve kanıt sırası düzenlenebilir. Güncel taslak panoya veya CSV dosyasına alınabilir. [Yol haritası](docs/product/roadmap.md)

## Yerel demoyu çalıştır

Gerekenler Node.js `24.24.0`, pnpm `12.9.1` ve Docker Compose v2. Docker'ı başlat ve depo kökünde çalıştır.

```sh
pnpm install --frozen-lockfile
pnpm demo:setup
pnpm dev
```

<http://127.0.0.1:3000> adresinde **Demoya gir** seçeneğini aç. **Örnek Ajans → Yeni araştırma** yolunu izle ve örnek Elazığ teklifini seç. Sonuçtan bir adayı açıp **Kanıtı göster** düğmesine bas, ardından **Taslak hazırla** ile kanıta bağlı taslağı gör. Yerel işleyici sentetik veriyi kullanır. [Kurulum ve test ayrıntıları](apps/web/README.md)

## Mimari ve doğrulama

| Parça | Sorumluluk |
| --- | --- |
| [Web uygulaması](apps/web/README.md) | Next.js ekranları, oturum ve çalışma alanı akışı |
| [Domain paketi](packages/domain/README.md) | TypeScript ile teklif, kanıt ve puanlama kuralları |
| [Veri modeli](docs/database/data-model.md) | PostgreSQL kayıtları, Supabase Auth ve çalışma alanı sınırları |
| [Sistem tasarımı](docs/architecture/system-design.md) | Bileşenler, sınırlar ve veri akışı |
| [Mimari kararlar](docs/architecture/adr/README.md) | Kararların gerekçeleri ve değerlendirilen seçenekler |
| [Ders tasarım paketi](docs/design/README.md) | Kullanım senaryosu, UML görünümleri ve kabul ölçütleri |

GitHub Actions belge, biçim, tip, birim testi, derleme, geçici veri tabanı ve Chromium kontrollerini çalıştırır. Tarayıcı testleri masaüstünü ve 390 piksel görünümü kapsar. [Test stratejisi](docs/testing/strategy.md)

## Katkı ve güvenlik

Ekip üyeleri ilk oturumda [başlangıç rehberini](docs/START-HERE.md) kullanır. Küçük dallar, taslak PR ve ekip incelemesi için [katkı rehberi](CONTRIBUTING.md) geçerlidir. Güvenlik bildirimleri için [güvenlik politikası](SECURITY.md) izlenir.

# 2026-12-11 — M1 B3 çalışma alanı ve araştırma kabulü

- Aşama / ilgili iş: M1 B3, iki örnek hesap, kalıcı araştırma kaydı ve kota rezervasyonu.
- Durum: Yerel Supabase üzerinde uygulandı ve geçici veri tabanında doğrulandı. Ekran ve arka plan yürütücüsü sonraki aşamalarda bağlanır.

## Ne değişti?

[SQL migration](../../../supabase/migrations/20261211000100_research_admission.sql) teklif sürümünü, araştırmayı, arka plan işinin kaydını ve rezervasyonu kalıcılaştırıyor. İki örnek hesap ayrı çalışma alanlarında gerçek yerel Supabase Auth oturumu kullanıyor.

## Yeni kavram

Transaction, birbiriyle ilgili yazmaların birlikte kalıcı olmasını sağlayan veri tabanı işlemidir. B3'te araştırma, arka plan işi ve kota rezervasyonu tek transaction içinde yazılır.

## Veri nasıl akıyor?

Auth oturumu → çalışma alanı üyeliği → istek anahtarı ve içerik kontrolü → kota kontrolü → araştırma, iş kaydı ve analiz hakkı rezervasyonu. Aynı anahtar ve içerik tekrar gelirse mevcut araştırma kimliği döner. Aynı anahtar farklı bir içerikle gelirse çakışma oluşur.

## Neden böyle?

Çalışma alanı satırı işlem bitene kadar kilitli kalır. İki istek aynı anda geldiğinde biri bekler ve öncekinin yazdığı sonucu görür. Okumalarda PostgreSQL RLS politikası yalnız üyesi olunan çalışma alanının verilerini döndürür. [ADR 0026](../../architecture/adr/0026-atomic-research-admission.md)

## Nasıl kontrol edildi?

- `pnpm test:db` çıkış 0. İki Auth hesabı yalnız kendi teklif, araştırma ve rezervasyonunu okudu. Çapraz yazma, iş bağlantısı ve başlatma girişimleri reddedildi.
- PostgreSQL'de beklediği gözlenen iki eşzamanlı çağrı ve bir ardışık tekrar tek araştırma kimliği, tek iş ve tek rezervasyon üretti. Kota için yarışan farklı isteklerden biri kabul edildi, diğeri 429 aldı. Rezervasyon hatasında hiçbir yeni kayıt kalmadı.
- Migration tekrarı kayıtları korudu. Geçici proje ve hacim kaldırıldı. Kullanımdaki demoda iki üyelik ve iki migration vardı. Test araştırmaları bu demoya yazılmadı.
- `pnpm install --frozen-lockfile`, `pnpm check:web`, `pnpm demo:setup`, `pnpm test:browser`, `node scripts/check-docs.mjs` ve `git diff --check` çıkış 0. Var olan web giriş akışı masaüstünde ve 390 pikselde geçti.

## Sunumda anlatabilirsin

“Veri tabanı hangi çalışma alanına üye olduğumu kontrol ediyor. İstek iki defa gelirse önceki araştırmayı gösteriyor ve hakkımı bir kez ayırıyor.”

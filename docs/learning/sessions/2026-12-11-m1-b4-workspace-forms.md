# 2026-12-11 — M1 B4 çalışma alanı ve formlar

- Aşama / ilgili iş: M1 B4, Türkçe çalışma alanı, teklif ve araştırma formları, ayrı Ayarlar.
- Durum: Yerel Supabase ile uygulandı. Masaüstü ve 390 piksel Chromium testleri geçti. İş yürütme ve sonuç paneli B5 kapsamındadır.

## Ne değişti?

Teklif oluşturma ve düzenleme, üç adımlı araştırma başlatma, araştırma geçmişi ve kayıt ayrıntısı eklendi. Ayarlar, hesap menüsünde ayrı açılır ve tema tercihini saklar. [Yerel kullanım](../../../apps/web/README.md)

## Yeni kavram

Bileşen, ekranın bağımsız bir işi üstlenen parçasıdır. Araştırma formu bileşeni seçilen teklif, geçerli adım ve gönderim durumunu taşır. Yeni adım açıldığında klavye odağı başlığa geçer.

## Veri nasıl akıyor?

Teklif formu → Next.js isteği doğrular ve oturumu tanır → Supabase yeni teklif sürümünü kaydeder → araştırma formu bu sürümü seçer → B3 işlemi araştırmayı, işi ve kota rezervasyonunu kaydeder → araştırma ayrıntısı açılır.

## Neden böyle?

Teklif güncellendiğinde eski araştırmalar kendi sürümünde kalır. Araştırma formu bağlantı kesilirse aynı içerik için aynı istek anahtarını kullanır. B3 bu sayede önceki kaydı döndürür. Testler kullanımdaki demodan ayrı veri tabanlarında çalışır. [ADR 0027](../../architecture/adr/0027-workspace-forms-boundary.md)

## Nasıl kontrol edildi?

- `pnpm check:web` çıkış 0. Biçim, lint, tip, dört birim testi ve derleme geçti.
- `pnpm test:db` çıkış 0. Yeni migration'ın tekrar çalıştırılması ve başka çalışma alanında teklif değiştirme engeli dahil B3 kontrolleri geçti.
- `pnpm test:browser` çıkış 0. Masaüstü ve 390 pikselde giriş, tema, teklif sürümü, klavye, hata mesajları ve bağlantı kaybı sonrası tek rezervasyon doğrulandı. Özet ve geçmiş ekran görüntüleri incelendi.
- `pnpm demo:setup`, `node scripts/check-docs.mjs` ve `git diff --check` çıkış 0. Kayıt yazmadan yerel giriş ve yeni araştırma formu açıldı.

## Sunumda anlatabilirsin

“Bir teklif kaydediyorum. Araştırma başlatınca uygulama o teklifin sürümünü ve ayırdığım analiz hakkını saklıyor. Bağlantı kopup tekrar denersem aynı araştırmayı geri alıyorum.”

## UI becerisi ve ilk uygulaması

Impeccable ve Anthropic frontend-design incelendi. Prospect'in ekran kararları için [depoya özel prospect-ui](../../../.agents/skills/prospect-ui/SKILL.md) seçildi. İlk uygulamada araştırma geçmişinin satırları gerçek teklif sürümü, bölge, hedef, oluşturulma tarihi ve durumla düzenlendi. Dar ekranda başlık ve durum önde kalır.

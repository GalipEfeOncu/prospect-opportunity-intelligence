# Öğrenerek geliştirme

Amaç: agentın yazdığını sunabilecek ve bakım kararını anlayabilecek düzeye gelmek. Kod satırı ezberi değil, veri akışı ve neden-sonuç.

## Her tamamlanan işten sonra

Agent chat içinde sade Türkçeyle şu 5 soruyu yanıtlar (genelde 5–10 kısa cümle):
1. Ne yaptım ve hangi kullanıcı işi değişti?
2. Yeni kavram ne demek? İlk geçtiğinde Türkçesini anlat.
3. Bizde nerede/nasıl kullanıldı? İlgili dosyaya link.
4. Nasıl kontrol ettim, sonuç ne? Yapılmayanı açık söyle.
5. Hangi sınır/risk kaldı ve sırada ne var?

Örnek: “Web scraping, bir sayfayı programla okuyup gereken bilgiyi ayırmaktır. Biz randevu bağlantısını bulmak için HTML içindeki linkleri inceliyoruz. Başarısız sayfayı ‘randevu sistemi yok’ saymıyoruz. Bugün yalnız tasarımını yazdık; gerçek site taranmadı.”

## Ders sırası

- M1: TypeScript tipleri, paket sınırları, HTTP/API, state, SQL ilişkileri, auth/authorization, fixture.
- M2: scraping, SSRF, queue/idempotency, structured output, kanıt doğrulama, puanlama/eval, maliyet rezervasyonu.
- M3: kullanıcı araştırması, örneklem yanlılığı, precision/recall, geri dönüş ölçümü.
- M4: webhook, imza doğrulama, entitlement, abonelik yaşam döngüsü, backup/restore.

Her oturum yalnız gerçekten yapılan kavramlar için [şablonla](session-template.md) `sessions/YYYY-MM-DD-konu.md` kaydı oluşturur. Kavram açıklaması [sözlüğe](glossary.md) tek yerde eklenir; her oturum kopyalanmaz. İsteğe bağlı kısa “bunu kendi cümlenle anlat” sorusu öğrenmeyi destekler, işi durduran sınav olmaz.

## Öğrenildi mi?

Her aşamada kullanıcı veri yolunu çizebilir, temel seçimin alternatifini açıklayabilir ve basit bir hata senaryosunda nereden başlayacağını söyleyebilir. Henüz göstermediği bilgi “öğrenildi” diye işaretlenmez.

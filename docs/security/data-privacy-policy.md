# Veri yaşam döngüsü — mühendislik temeli

Nihai gizlilik metni veya hukuki görüş değildir. M3 gerçek kullanıcı/aktarımı ve M4 tahsilatı öncesi faaliyet/sağlayıcıya özel değerlendirme gerekir. Eski araştırma kaynakları güncel hukuki onay sayılmaz.

## Minimum veri

Hesap kimliği, çalışma alanı, teklif, şirket/domain ve izinli gözlem, source/time/method, puan, taslak, feedback, quota/cost. Kişisel alıcı email/telefon, çalışan listesi, sosyal profiller, hasta/müşteri bilgisi veya oturum cookie toplama yok. Gerçek kişi işletmeleri ve hesap verisi yine kişisel veri içerebilir.

Ham sayfa bellekte işlenir, default disk/log yok. Sadece lisansın izin verdiği kısa excerpt veya structured fact/hash saklanır. Kullanıcı verisi fixture diye Git'e yazılmaz. Model yalnız gerekli temizlenmiş metni alır; provider store:false tüm log/saklamayı sıfırlamaz.

## Başlangıç süreleri

[ADR 0018](../architecture/adr/0018-retention.md): analiz/kanıt/taslak ve ürün olayları 90 gün, operasyon logları 14 gün, freshness 30 gün. Bunlar mühendislik başlangıç varsayımları; daha kısa kaynak şartı öncelikli. Hesap kapanınca ilişkili veri silme işi; finansal minimum kayıtların yasal süresi M4te ayrıca belirlenir. Backup expiry ve downstream vendor saklaması ayrı kaydedilir.

## Silme ve düzeltme

Tombstone→kuyruk iptali→aktif yazmanın engellenmesi→child kayıtları temizleme→vendor mümkün silme→tamamlanma. Restore sonrasında silme kayıtları yeniden uygulanır. Firma iddiası için düzeltme/itiraz yolu, yanlış kanıtın puan ve taslaktan çıkarılması. Export tenant scoped; yalnız kaynak izinli alanlar.

## Canlı veri öncesi doldurulacak envanter

Her alan için amaç, kişisel veri durumu, dayanak/izin, controller/processor rolü, ülke/bölge, subprocessor, aktarım mekanizması, süre ve silme yolu. KVKK ve ilgili ülkelerdeki düzenlemeler faaliyet özelinde değerlendirilir; “B2B” veya halka açıklık tek başına izin değildir. Ülke kapsamı Türkiye; global açılım ayrı karar. Gönderim yok; gelecekte eklenirse ticari ileti kuralları ayrı incelenir.

[Kaynak kaydı](../data-sources/source-register.md), [sağlayıcı veri notu](../research/implementation-decisions-2026-10-05.md), [ödeme sınırı](../commercial/billing-and-launch.md).

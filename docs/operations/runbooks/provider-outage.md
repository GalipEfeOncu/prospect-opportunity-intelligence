# Runbook: sağlayıcı kesintisi / gider artışı

1. Correlation IDlerle etkili provider/stage/run aralığını bul; raw payload paylaşma.
2. İlgili flag/consumerı kapat; bütçe aşımında yeni ücretli çağrıları kes. Uçuşta çağrıları ledgerda takip et.
3. Hata sınıfını ayır: 429/5xx/auth/şema/kaynak hakkı/robots/maliyet. Denialı farklı proxy/model ile aşma.
4. DB run/outbox/attempt kayıtlarını koru. Delayed/partial/failed nedeni göster. Tombstone olan işi yeniden başlatma.
5. Kullanıcı rezervasyonlarını gerçekleşen tüketimle uzlaştır; provider başarısız çağrı giderini silme. Çift hak düşme ve duplicate sonuç için kontrol et.
6. Çözüm sonrası sentetik canary, sonra yetkili küçük canlı örnek. Fiyat/terms/model drift ise ADR/eval yenile. Otomatik pahalı fallback yok.
7. Tarih, etki, neden, veri/gider, düzeltme ve rollback kaydı; MEMORY ve risk/debt güncelle. Müşteriye mesaj gönderimi yalnız yetkili kapsamda.

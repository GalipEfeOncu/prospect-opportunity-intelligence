# ADR 0028: Yerel örnek araştırma işleyicisi ve kanıt kaydı

- Status: accepted
- Date: 2026-12-11
- Owner: proje yürütücüsü
- Scope: M1 B5 yerel sentetik araştırma. [ADR 0004](0004-background-jobs.md), [ADR 0025](0025-domain-scoring-inputs.md) ve [ADR 0026](0026-atomic-research-admission.md) ile birlikte geçerli.

## Context

B4 araştırma kaydını, işi ve ayrılan analiz hakkını oluşturur. Kullanıcının araştırmayı ekrana bağlı kalmadan tamamlayabilmesi ve her puan katkısının kaynak gözlemine kadar izlenebilmesi gerekir.

## Options considered

- Form isteğinde puanı hemen hesapla. Yerel örneği açar, fakat kayıtlı işten devam etmeyi ve iş durumlarını göstermez.
- PostgreSQL'deki işi yerel Node işleyicisine ver. İş durumu, iptal, rezervasyon ve tekrar denetimi veri tabanında kalır.
- Yönetilen iş servisini B5'te aç. Yerel sentetik demo için hesap, bağlantı ve ayrı servis gerektirir.

## Decision

Yerel web başlatıcısı bir Node işleyicisi açar. İşleyici yalnız aynı makinedeki Supabase ile haberleşir ve bölgeye göre sürümlenmiş sentetik gözlemleri okur. Dış URL'lere bağlantı kurmaz. Kaydedilen teklif sürümü ve eşik, B2 domain puanlayıcısına girer. Sonuçta kural katkıları, gözlem kimlikleri, kaynak ve kontrol kapsamı korunur.

Bir iş, geçici bir sahiplik anahtarıyla en çok üç kez alınabilir. Yayın ve iptal, çalışma alanı satırında B3 ile aynı kilit sırasını kullanır. Yalnız geçerli anahtar sonuç yazabilir. Tek işlemde adaylar, gözlemler ve kullanılan analiz hakkı kesinleşir. Tamamlanmayan veya kaynağa erişilemeyen analizler hak tüketmez. İptal yayın öncesinde kesinleşirse geç kalan sonuç reddedilir ve rezervasyon bırakılır.

B5 sonuç listesini, eşik kararını ve ayrı kanıt kapsamını gösterir. Bir puan katkısı kaydedilmiş gözlemine gider. Örnek kaynak adresleri metin olarak gösterilir.

## Consequences

Yerel araştırma tarayıcı açık kalmadan ilerleyebilir. İşleyici kesilirse süre dolunca yeni deneme yapılabilir. Sonuçlar bir defada yayınlanır. Kısmi sonuç, hedefe ulaşılamadığında veya bir aday değerlendirilemediğinde görünür. Kaynak sağlayıcısı ve taslak üretimi kendi aşamalarındadır.

## Rollback

Yerel işleyici durdurulur. Mevcut araştırma ve kanıtlar korunur. Kalıcı şema değişiklikleri için ileri migration hazırlanır.

## Revisit trigger

Gerçek sağlayıcı, iş başına aşamalı yayın, birden fazla eşzamanlı iş veya uzaktan iş dağıtımı gerektiğinde.

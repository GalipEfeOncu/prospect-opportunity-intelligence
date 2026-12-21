# ADR 0026: Araştırma kaydı ve kota rezervasyonunu birlikte oluştur

- Status: accepted
- Date: 2026-12-11
- Owner: proje yürütücüsü
- Scope: M1 B3, yerel keşif isteğinin kabulü. [ADR 0004](0004-background-jobs.md) ve [ADR 0009](0009-multi-tenancy.md) ile birlikte geçerli.

## Context

Aynı araştırma isteği bağlantı kopması veya çift tıklama nedeniyle birden fazla kez gelebilir. Bir araştırmanın kaydedilip arka plan işi veya kota kaydı oluşmadan kalması da engellenmeli.

## Options considered

- İstemcide düğmeyi kilitle. Tek arayüzde çift tıklamayı azaltır, eşzamanlı ve tekrarlanan sunucu isteklerini engellemez.
- Araştırmayı, işi ve kotayı ayrı çağrılarla yaz. Bağlantı kesildiğinde kısmi kayıt ve ek uzlaştırma ihtimali oluşur.
- Üyeliği, istek anahtarını, kotayı ve üç yazmayı tek PostgreSQL işlemi içinde kontrol et.

## Decision

Oturum sahibi, yalnız üyesi olduğu çalışma alanında `start_analysis_run` çağırabilir. Kimlik Supabase Auth belirtecinden gelir. İç iş tablosu ve doğrudan yazma yetkileri istemciye verilmez. Fonksiyon sabit arama yolu ve şeması açık adlarla çalışır. Teklif, araştırma, iş ve rezervasyon ilişkilerinde çalışma alanı anahtarı yabancı anahtarın parçasıdır. Okunabilir tablolarda RLS üyelik koşulunu uygular.

Yeni istek için çalışma alanı satırı işlem boyunca kilitlenir. Çalışma alanına özel istek anahtarı ve doğrulanmış alanlardan üretilen içerik özeti karşılaştırılır. Aynı anahtar ve içerik önceki araştırmayı döndürür. Anahtar aynı ve içerik farklıysa 409 döner. Kota ve aktif iş kontrolleri yalnız yeni istek içindir. Araştırma, tek iş kaydı ve tek rezervasyon birlikte yazılır. Geçersiz veya yetersiz kotalı istek bu üç kaydı değiştirmez.

B3 yalnız yerel sentetik keşif kabulünü, sabit demo hakkını ve analiz tavanının rezervasyonunu uygular. Araştırma hedef sayısı ile ayrılan analiz hakkı ayrı tutulur. İşin yürütülmesi, tüketimin uzlaştırılması ve HTTP uygulama rotası sonraki aşamalardadır.

## Consequences

İstek tekrarı aynı çalışma alanında aynı araştırma kimliğini döndürür. Ayrı çalışma alanları aynı anahtarı kullanabilir. Yeni kabul işlemleri çalışma alanı başına sıralanır. Yürütücü eklendiğinde kota değiştiren işlemler aynı kilit sırasını gözetmelidir.

## Rollback

Önce kabul çağrısı durdurulur ve iş kayıtları korunur. Veri olan ortamda ileri düzeltme migration'ı ile geri dönülür. Test çalıştırıcısı yalnız kendi rastgele adlı geçici Compose projesini ve veri hacmini kaldırır.

## Revisit trigger

Aktif araştırma sınırı değiştiğinde, iş dağıtıcısı ve kota uzlaştırması bağlandığında veya ölçülen kilit beklemesi kabul süresini etkilediğinde.

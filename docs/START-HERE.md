# Beş dakikada proje

## Takım arkadaşının ilk oturumu

1. [Depoyu](https://github.com/GalipEfeOncu/prospect-opportunity-intelligence) klonla ve Codex'te proje klasörünü seçerek yeni sohbet aç. Ekip dalına göndermek için kendi GitHub hesabınla yazma erişimi gerekir.
2. **devam et** yaz. Codex açılışta kökteki `AGENTS.md` yönergelerini okur. Ajan [aktif işi](operations/agent-handoff.md) bulur, hangi sonucun beklendiğini söyler ve iş dalında çalışır. Yarım iş varsa mevcut dalı sürdürür. [Codex başlangıç yönergeleri](https://learn.chatgpt.com/docs/agent-configuration/agents-md)
3. Ajan bitirince taslak PR bağlantısını aç. PR, dalda yapılan değişiklikleri `main`e alma önerisidir. **Commits** altında adımları, **Files changed** altında dosya farklarını, **Checks** altında otomatik testleri görebilirsin. İncelemeye başlamak için PR'daki kabul ölçütlerini ve inceleme notunu kullan. [İnceleme ve düzeltme adımları](operations/github-workflow.md#pr-incelemesi)

Beraber incelerken hazırladığın PR bağlantısını gönderip **“Bu PR'ı kabul ölçütlerine göre incele, sorunları dosya ve satırla göster”** diyebilirsin. Düzeltme gerekiyorsa aynı PR üzerinden devam edilir.

## Neyi yapıyoruz?

Bir ajansın sattığı hizmeti tanımlayıp bu hizmetle eşleşen firmaları araştırıyoruz. Her öneride kaynağı, gördüğümüz olguyu, hizmetle bağlantısını ve bilmediğimiz kısmı gösteriyoruz. Seçilen firmalar için düzenlenebilir mail taslakları hazırlıyoruz.

## Dört ayrı başarı

1. **Öğrenme:** Akışı kendi cümlelerinle anlatmak, hata kaynağını bulmak, küçük değişiklik yapabilmek.
2. **Mühendislik/CV:** Tekrarlanabilir kurulum, çalışan demo, ölçüm, güvenlik ve açıklanmış kararlar.
3. **Akademik:** Araştırma sorusu, karşılaştırma, deney kaydı, sınırlılıklar ve AI katkı beyanı.
4. **Ticari:** Gerçek seçim, ikinci kullanım ve ödeme. 10–20 müşteri hedef; mevcut sonuç değil.

## İlk akış

Teklif: “Randevu taleplerini çevrim içi toplayıp WhatsApp'a yönlendiriyorum.” Kullanıcı hedef sektör/bölgeyi seçer. Sistem bütçe içinde adayları araştırır, uygun olanları kaynaklarıyla gösterir. Kullanıcı seçer, taslakları gözden geçirir. Sistem göndermez.

## İlk teknoloji kararları

Next.js ve TypeScript ekranı çalıştırır. Supabase Auth ve PostgreSQL örnek hesapları, çalışma alanlarını ve sonuçları saklar. Yerel işleyici sabit örnek veriden aday üretir. Puanı sürümlenmiş kurallar hesaplar. Canlı kaynaklar ve model sağlayıcıları sonraki aşamalarda değerlendirilir.

## Şimdi ne yapılabilir?

Örnek hesapla yerelde araştırma başlatılabilir, adaylar ve puanın dayandığı kanıtlar incelenebilir. Bir aday için, her cümlesi kayıtlı bir gözleme bağlı yerel şablon taslağı açılabilir. Kurulum adımları [yerel çalışma rehberinde](../apps/web/README.md), tüm aşamalar [uygulama listesinde](product/implementation-backlog.md) ve [yol haritasında](product/roadmap.md).

Her iş bittiğinde agent şunu anlatır: **Ne yaptım? Bu kavram ne? Bizde nerede kullanıldı? Nasıl kontrol ettim? Neyi henüz bilmiyoruz?** Ayrıntılar [öğrenme dosyasında](learning/README.md), karar nedenleri ADR'dedir.

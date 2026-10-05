# Faz 3 — Stack ve ölçüm

## Girdiler

ADRler, implementation research, quotas, source register.

## İş

Stacki gerçek workloadla doğrula. Modelleri aynı Türkçe split/bütçeyle kıyasla; API ancak yetki+ceiling varsa. Toplam maliyete compute/host/lisans/retry dahil.

## Çıktı

Deney manifesti/metrics; gerektiğinde superseding ADR.

## Çıkış kanıtı

Doküman fiyatı benchmark değil. Bütçesiz çağrı yok; bilinmeyen erişim başarılı sayılmaz.

## Çalışma ve kapanış

AGENTS.mddeki yetki, veri, test ve sade anlatım kurallarına uy. Mevcut yetkiyi tekrar sorma; dış işlem kapısını aşma. Mevcut modelle çalış; kendiliğinden model değiştirme veya alt agent başlatma. Tam komut/exit sonucu, öğrenme notu, AI katkı kaydı ve MEMORY kapanışı gerekir. Bağımsız review yapılmadıysa yapıldı deme.

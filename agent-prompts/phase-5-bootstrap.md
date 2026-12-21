# Faz 5 — M1 çalıştırılabilir temel

## Girdiler

M0 docs/ADRs, PRODUCT, DESIGN.

## İş

Runtime pin/lockfile koru. Next/TypeScript strict, gerekli UI/test/DB araçlarını tam sürümle ekle; dependency gerekçesi/lisans/advisory kontrolü. Local Supabase; fixture provider varsayılan. ADR0020/0021 ve docs/architecture/execution-profiles.md zorunlu: Gemini yok; kurulum sonrası ücretsiz/internetsiz sunum, aynı domain/API/SQL, yerel görevler ve şablon taslak. Dış secret/font/CDN/telemetry zorunlu bağımlılığı ekleme; olmayan dev/demo komutunu varmış gibi yazma.

## Çıktı

Gerçek install/dev/check/build komutları, CI, app/package sınırları.

## Çıkış kanıtı

Temiz kurulum, typecheck/build ve ilgili testler exit 0; handoff+öğrenme kaydı. Production otomatik değil.

## Çalışma ve kapanış

AGENTS.mddeki yetki, veri, test ve sade anlatım kurallarına uy. Mevcut yetkiyi tekrar sorma; dış işlem kapısını aşma. Mevcut modelle çalış; kendiliğinden model değiştirme veya alt agent başlatma. Tam komut/exit sonucu, öğrenme notu, AI katkı kaydı ve MEMORY kapanışı gerekir. Bağımsız review yapılmadıysa yapıldı deme.

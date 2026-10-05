# Faz 4 — Contract ve güvenlik

## Girdiler

system-design, API/schema, threat model, ADR, kaynak/billing.

## İş

Tenant, SSRF, outbox, quota atomicity, cancel/delete race ve draft grounding kontrolü. Riskin hangi live gatei durdurduğunu yaz; tüm sentetik geliştirmeyi durdurma.

## Çıktı

Risk/debt ve kanıtlı review notu.

## Çıkış kanıtı

API/veri/iş durumları tutarlı; güvenli egress yoksa browser kapalı. Ek reviewer ancak açık yetkiyle.

## Çalışma ve kapanış

AGENTS.mddeki yetki, veri, test ve sade anlatım kurallarına uy. Mevcut yetkiyi tekrar sorma; dış işlem kapısını aşma. Mevcut modelle çalış; kendiliğinden model değiştirme veya alt agent başlatma. Tam komut/exit sonucu, öğrenme notu, AI katkı kaydı ve MEMORY kapanışı gerekir. Bağımsız review yapılmadıysa yapıldı deme.

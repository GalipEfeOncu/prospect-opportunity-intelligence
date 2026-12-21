# 2026-12-20 — M1 B6.1 kanıta bağlı taslak

- Aşama / ilgili iş: M1 B6.1, dal `codex/m1-b6-1-evidence-draft`.
- Durum: uygulandı ve yerelde doğrulandı. GitHub kontrolleri ve ekip incelemesi, PR açıldıktan sonra yapılacak. B6.2 ve B6.3 yapılmadı.

## Ne değişti?

Araştırma sonucunda bir adayın panelinde **Taslak hazırla** düğmesi var. Düğme, adayın kayıtlı gözlemlerinden ve araştırmanın teklif sürümünden tek bir yerel şablon taslağı üretir. Taslak sayfası konuyu, gövdeyi ve her cümlenin dayanağını gösterir. Sayfa yenilenince aynı kayıt açılır. Kod: [migration](../../../supabase/migrations/20261220000000_evidence_drafts.sql), [domain](../../../packages/domain/src/draft.ts), [taslak ekranı](../../../apps/web/src/workspace/draft-review.tsx), [karar](../../architecture/adr/0031-evidence-grounded-template-drafts.md).

## Yeni kavram

Dayanaklı üretim: üretilen her cümle bir kayda bağlanır. Cümleyi kullanıcı veya uygulama yazmaz, veri tabanı kayıtlı alıntıdan çıkarır. Böylece “bu cümle nereden geldi?” sorusunun cevabı her zaman bir gözlem satırıdır.

## Veri nasıl akıyor?

Aday seçimi → sunucu eylemi yalnız aday ve teklif sürümü kimliğini gönderir → veri tabanı kullanılabilir gözlemleri seçer, cümleleri alıntıdan üretir, konu ve gövdeyi şablondan yazar → taslak ve cümle kayıtları birlikte kaydedilir → ekran taslağı ve dayanakları okur. Açılışta `reviewDraft` her dayanağın hâlâ güncel olup olmadığını bugünün tarihiyle yeniden bakar.

## Neden böyle?

İstemcinin gönderdiği metni doğrulamak yerine, istemciden metin almayı bıraktık. Alternatif, uygulama kodunda üretip veri tabanında karşılaştırmaktı. Bedeli: şablon SQL'de ve kullanılabilirlik kuralı iki yerde. Bu borç D12 olarak kayıtlı. Dayanağın süresi taslak yazıldıktan sonra dolarsa taslak değişmez, ama açılışta **İnceleme gerekli** olur ve ilgili cümle işaretlenir.

## Nasıl kontrol edildi?

- `pnpm test:db` geçici veri tabanında uydurma, eski, çürüten, başka adaya ait cümleyi, değiştirilmiş cümleyi, bozuk gövdeyi, metin parametreli çağrıyı, başka çalışma alanını, yanlış teklif sürümünü ve doğrudan tablo yazmayı reddetti. Eşzamanlı iki istek tek taslak üretti.
- `pnpm check:domain` ve `pnpm check:web` biçim, lint, tip, birim testi ve derlemeyi çalıştırdı. 17 domain birim testinin beşi `reviewDraft` içindir.
- `pnpm test:browser` masaüstü ve 390 pikselde taslağı açtı, kanıta klavyeyle gitti, yenilemeyi ve süre dolunca **İnceleme gerekli** durumunu doğruladı.
- Kanıtlamadığı: gerçek kullanıcı kullanımı, düzenleme, kopyalama, CSV ve silme (B6.2–B6.3).

## Sunumda anlatabilirsin

“Taslaktaki her cümlenin yanında hangi gözleme dayandığını görebiliyorum. Dayanağın süresi geçerse taslak kendini ‘inceleme gerekli’ olarak işaretliyor.”

Düşünme sorusu: Bir cümlenin kaynağını doğrulamak için neden metni karşılaştırmak yerine metni veri tabanında üretmeyi seçtik?

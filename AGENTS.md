# Araç Rehberi — Agent Kuralları

Mobil uygulama: parça tanıma, arıza ön değerlendirme, bakım takibi, topluluk, sohbet, Premium.

## Değişmez ilkeler
- Kesin teşhis/fiyat garantisi yok; "olası neden" + belirsizlik. Veri yoksa uydurma, "güncel veri yok" de.
- Kritik riskte (fren, direksiyon, yakıt kaçağı, yangın/duman, aşırı hararet, kritik lastik, yüksek voltaj) tamir adımı verme; güvenli durma + uzman yönlendirmesi.
- Varsayılan gizlilik **özel**. Plaka, VIN, konum asla herkese açık değil.
- Premium yetkisi yalnızca sunucu doğrulamasıyla. Kritik güvenlik uyarıları ve kullanıcının kendi verisi ücretsiz kalır.
- Resmi arıza ve bakım metni, açık internet bilgisinden kısa ve özgün yazılır. Başkasının metni kopyalanmaz. Kaynak adresi ve erişim tarihi yazılır. Ayrı uzman onay kapısı yoktur (K-015). Metin ön bilgidir.

## Nasıl çalışılır (token dostu)
- Roadmap'in tamamını okuma. Sıra: `docs/roadmap/00-INDEX.md` → aktif faz dosyası → **tek görev (G)** + o fazın "Önce oku" listesi.
- Önce repodaki gerçek durumu incele; "mevcut" denen özellikleri yeniden yazma, eksiği raporla.
- Mevcut mimari ve teknoloji esas; sürüm yükseltme ayrı görev (`docs/spec/13-teknoloji.md`).
- Tek görev, kısa plan, uygulama, ilgili test. Kapsam dışı dosyaya dokunma; gereksiz bağımlılık ekleme.
- Bitişte kısa rapor: değişen dosyalar · özet · test · kalan. Sonra maddeleri `[x]` yap. Tamamlanmayanı işaretleme.

## Komutlar
Node.js 26. Kökte: `npm ci` · `npm run lint` · `npm run typecheck` · `npm run test` · `npm run build`

## Mimari özeti
Expo SDK 58, TypeScript 6.0.3, Supabase (Postgres 17, Auth, Storage, Realtime). Ayrı API süreci yok. Tipler `packages/types`. Türkçe, km ve TL `packages/i18n`. Hata süzgeci `packages/observability`; analitik yok. Ayrıntı `docs/DECISIONS.md`.

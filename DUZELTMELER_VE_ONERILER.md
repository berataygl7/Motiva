# Düzeltmeler ve öneriler

## Düzeltilen hatalar
1. Kayıt/giriş/profil `[x]` işaretliydi ama kural "tamamlanmadan işaretleme" diyordu → işaretsiz, Faz 03/G1'de doğrulanır.
2. T12 (sohbet) T13'ten (Premium) önceydi; fazlarda Premium (9) sohbetten (10) önce → T13 önce, T12 sonra.
3. Bakım hatırlatması Faz 8'de, push altyapısı Faz 10'daydı → push Faz 8/G4'e çekildi.
4. Moderasyon kuyruğu ve admin paneli (bölüm 10) fazlarda yoktu → Faz 5, 7, 8'e eklendi.
5. Güvenlik kapısı arıza içeriğinden önce → Faz 6/G1.
6. Hata izleme MVP'de ama Faz 9'daydı → Faz 1/G5.
7. `arac_rehberi_mockup.png` ekte yok → referans kaldırıldı.
8. `docs/PRODUCT_ROADMAP.md` yolu → `docs/roadmap/` + `docs/spec/`.
9. Bölüm 1–11 ile fazlar aynı maddeleri tekrarlıyordu → ayrıştırıldı.

## Eklenen eksikler (metinde "(Ek)")
- Uygulama içi hesap silme; topluluk/mesaj verisi için sil/anonimleştir; aktif abonelik bildirimi.
- Mağaza UGC gereklilikleri, gizlilik etiketleri/Data safety, yaş derecelendirme.
- Yaş sınırı, mesaj saklama ve şifreleme kararları (Faz 0, 10).
- Medyada EXIF/konum temizleme, plaka/yüz uyarısı.
- Serbest metin eşleştirme kararı; sorumluluk reddi kabul kaydı.
- Ek varlıklar: `push_tokens`, `moderation_actions`, `audit_logs`, `content_versions`.
- Yerelleştirme, lisans kaydı, RUNBOOK.

## Ekleyebilirsin (öneri — pakete eklenmedi)
- **Erken yayın:** Faz 0–8 sonrası yayın; topluluk/sohbet/Premium sonra. Moderasyon yükü ve risk azalır.
- **Feature flag:** Topluluk, sohbet, Premium kademeli açılır.
- **Türkiye'ye özgü hatırlatmalar:** muayene, trafik sigortası, kasko, MTV tarihleri.
- **Masraf ve yakıt takibi**, belge arşivi.
- **Araç geçmişi dışa aktarma (PDF)** — satışta işe yarar; KVKK veri taşınabilirliği için de.
- **Uzman/usta doğrulama rozeti** topluluk içinde.
- **Gönderi arama ve etiketler.**
- **Otomatik içerik moderasyonu** (uygunsuz görsel/metin).
- **OBD-II arıza kodu okuma** (ileri sürüm).
- **Davet/yönlendirme** büyüme için.

## Doğrulayın
Mağaza politikaları, Türkiye tüketici hukuku (abonelik, cayma) ve KVKK ayrıntıları değişebilir; yayın öncesi güncel kaynak ve uzmanla kontrol edin.

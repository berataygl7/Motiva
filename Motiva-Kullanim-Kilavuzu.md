# Motiva kullanım kılavuzu

Motiva, aracını tanımana, kilometresini ve bakımını takip etmene, bir belirti için **olası neden** ve **güvenli ilk adım** görmene yardım eder.

Bu kılavuz uygulamadaki ekranlara göredir. Dil Türkçedir. Kilometre `km`, para `TL` olarak yazılır.

## Motiva ne yapar, ne yapmaz

Motiva şunları yapar:

- Araç kaydı, kilometre ve bakım takibi
- Gözle bakış listesi (Araç Kontrol Desteği)
- Belirti için ön değerlendirme (Araç Arıza Desteği)
- Desteklenen araçlarda 2D parça şeması
- İsteğe bağlı topluluk, sohbet ve Premium ekranları

Motiva şunları yapmaz:

- Kesin teşhis koymaz
- Kesin fiyat veya servis teklifi vermez
- Profesyonel usta veya servisin yerini almaz
- Veri yoksa tahmin uydurmaz; ekranda **güncel veri yok** yazar

Çıktı her zaman ön bilgidir. Emin değilsen parçayı sökme.

## Güvenlik

Uygulamayı **sürüş sırasında kullanma**. Önce güvenli bir yere çek, sonra devam et.

Şu belirtilerde tamir adımı yoktur. Güvenli yerde dur, yol yardımı veya uzman çağır:

- Fren pedalı yumuşak, geç tutuyor veya fren uyarısı
- Direksiyon boşluğu, ağırlaşma veya kontrol kaybı
- Yakıt kokusu veya kaçak
- Duman, alev veya yanık kokusu
- Aşırı hararet
- Patlak veya güvensiz lastik
- Hibrit / elektrikli araçta yüksek voltaj uyarısı

Kaputu açıp sıcak parçaya, radyatör kapağına veya turuncu yüksek voltaj kablosuna dokunma.

Plaka, şasi numarası (VIN) ve konum herkese açık gösterilmez. Sohbette ve paylaşımda bunları, şifreyi veya başkasının özel bilgisini yazma.

## Uygulamayı açma

Bu depoda uygulama henüz mağaza paketi olarak durmaz. Geliştirme ortamında açmak için:

1. Node.js 26 kurulu olsun.
2. Proje kökünde `npm ci` çalıştır.
3. `apps/mobile` klasöründe Expo’yu başlat:

```text
npx expo start
```

4. Telefonda Expo Go veya emülatör ile aç. Web için aynı komuttan tarayıcı seçeneğini kullan.

Hesap sunucusu bağlıysa giriş gerçek hesaptır. Bağlı değilse giriş ekranı **önizleme** der; şifre bir yere gönderilmez, oturum bu cihazda kalır.

## İlk açılış ve hesap

1. Açılış ekranında **Motiva** görünür.
2. Oturum yoksa **Giriş** ekranı açılır. İlk kez kullanıyorsan **Hesabın yok mu? Önce kayıt ol** ile kayıt ekranına geç.
3. Kayıtta ad, e-posta ve şifre yaz. Şifre en az 8 karakterdir.
4. Şu kutuları işaretle:
   - 18 yaşındayım
   - Hesabı kendi adıma açıyorum
   - Kullanım koşulları, gizlilik metni ve topluluk kuralları
   - Sohbet ve paylaşım sorumluluğu
5. **Hesap oluştur** de. E-posta doğrulaması istenirse gelen kutudaki bağlantıyı aç.

Girişte e-posta ve şifre yeter. Google veya Apple ile devam kısayolu, sunucu bağlıyken çalışır.

Şifreni unuttuysan **Şifremi unuttum** ile e-postana bağlantı iste. Bağlantı uygulamayı açar; yeni şifreyi iki kez yaz.

Tanıtım metni (`Başlamadan önce`) sorumluluk reddi, sürüş uyarısı ve kabul kutusunu gösterir. Kutu işaretlenmeden ilerlenmez.

Kullanım koşulları, gizlilik metni ve topluluk kuralları kayıt ekranından açılır. Bu metinler taslaktır; hukuk incelemesi kayıtlı değildir.

## Alt menü

Girişten sonra altta altı sekme vardır:

| Sekme | Ne işe yarar |
|---|---|
| Ana | Araç özeti, kontrol, arıza, yaklaşan bakım, bildirimler |
| Araç | Araç listesi, ekleme, profil, şema |
| Arıza | Belirti, parça alanı veya serbest metin ile ön değerlendirme |
| Bakım | Bakım takvimi ve kayıt |
| Sohbet | Bire bir mesaj; topluluk buradan da açılır |
| Profil | Hesap, gizlilik, topluluk, Premium, çıkış, hesap silme |

Topluluk ve Premium alt sekme değildir; **Profil** veya **Sohbet** üzerinden açılır.

## Ana sayfa

Ana sayfada sırayla şunlar durur:

1. **Kayıtlı araç** — yoksa araç ekle. Birden fazla araç varsa hangisinin açık olacağını seç.
2. **Araç Kontrol Desteği** — seçili araçla gözle bakış listesi.
3. **Araç Arıza Desteği** — seçili araçla belirti akışı.
4. **Yaklaşan bakım** — kayıt girilince görünür.
5. **Son rehberler** — henüz açılmış rehber yoksa boş kalır.
6. **Bildirimler** — uygulama içi hatırlatmalar ve tercihler.

Kontrol ve arıza, önce bir araç seçilince o araçla açılır.

## Araç ekleme ve profil

**Araç** sekmesinde **Araç ekle** de.

Zorunlu alanlar: marka, model, model yılı, motor / yakıt / varyant. Kilometre isteğe bağlıdır; 0 ile 1.999.999 arasında tam sayı olmalıdır.

Örnek kısayollar yalnızca doldurmak içindir; uyumluluk sözü değildir:

| Tür | Örnek |
|---|---|
| Otomobil | Fiat Egea Sedan, 2016–2020, 1.4 Fire benzin |
| Otomobil | Renault Clio (5. nesil), 2020–2023, 1.0 TCe benzin |
| Otomobil | Toyota Corolla (E210), 2019–2023, 1.8 Hybrid |
| Otomobil | Volkswagen Golf (Mk7), 2013–2019, 1.6 TDI dizel |
| Otomobil | Ford Focus (Mk3), 2015–2018, 1.5 TDCi dizel |
| Motosiklet | Honda PCX 125, 2021–2025, 125 benzin |

Katalogda olmayan bir araç da kaydedilir. O zaman **Katalogda yok** yazar; parça uyumu sözü verilmez.

Plaka en fazla 16, şasi numarası en fazla 17 karakterdir. İkisi de paylaşılmaz. Konum tutulmaz. Kilometre **kullanıcı tarafından girildi** diye işaretlenir.

Araç profilinde:

- Bilgileri düzenle ve kaydet
- Kilometre kayıtlarını gör
- **Parça şemasını aç**
- Paylaşım kartını yönet (varsayılan kapalı)
- Aracı sil

Paylaşım açılırsa yalnızca senin açtığın alanlar gider: marka/model, yıl, motor, kilometre. Plaka, şasi ve konum kartta yoktur.

## Parça şeması

Araç profilinden şemayı aç. Yakınlaştır, uzaklaştır, kategori seç veya parça ara. Şema ile liste arasında geç.

Parçaya dokununca ad, görev ve açıklama kartı açılır. Kart ön bilgidir; kesin teşhis değildir.

Şema kaydı örnek olarak Fiat Egea varyantına bağlıdır. Araç katalogla uyuşmuyorsa uyarı çıkar. Motosiklet için tam parça şeması bu sürümde yoktur.

## Araç Kontrol Desteği

Ana sayfadan veya kontrol ekranından aç. Araç **park halindeyken** bak. Bu kesin kontrol veya teşhis değildir.

Her madde için birini seç:

- Sorun görmedim
- Dikkat çeken bir şey var
- Emin değilim

Listedeki maddeler: lambalar, lastik görünümü, patlak veya güvensiz lastik, gösterge lambaları, fren uyarısı, direksiyon, kaçak veya yakıt kokusu, duman veya yanık kokusu, hararet, yüksek voltaj uyarısı.

Hibrit veya elektrikli değilse yüksek voltaj maddesinde **Sorun görmedim** seçebilirsin.

Tüm maddeler işaretlenince **Kontrolü kaydet**. Kayıt özeldir. Kritik işaret varsa tamir adımı yoktur; güvenli durma ve uzman yönlendirmesi geçerlidir. Dikkat veya belirsizlikte arıza desteği olası neden gösterebilir.

## Araç Arıza Desteği

**Arıza** sekmesi üç yoldan ilerler:

1. **Parça alanından ilerle** — Motor, Soğutma, Fren, Direksiyon, Yakıt sistemi, Lastik, Elektrik
2. **Belirtiden ilerle** — listedeki belirti
3. **Serbest metinle ilerle** — örneğin “fren pedalı yumuşak”

Belirti ekranında sorunu kendi cümlenle yazabilirsin. Fotoğraf veya kısa video **isteğe bağlıdır**; eklemeden de akış biter.

Medya kuralları:

- Fotoğraf: JPEG, PNG veya WebP, 2 MB altı
- Kısa video: MP4, 15 MB altı
- Konum bilgisi çıkan dosya kabul edilmez
- Galeri izni verilmezse medyasız devam et

Kritik belirti seçilirse teyit adımı atlanır; doğrudan güvenli durma metni gelir.

Kritik değilse **Sorun bu parçada mı?** ekranı açılır:

- Evet, bu alan
- Hayır, alanı değiştir
- Emin değilim

Kısa netleştirme sorularına Evet / Hayır de. Sonra **Ön değerlendirme** gelir.

Ön değerlendirmede şunlar durur:

- Bu kesin teşhis değildir
- Olası neden ve neden gösterildiği
- Senin güvenle yapabileceğin adımlar (yalnızca kolay ve zararsız işler)
- Profesyonel iş uyarısı
- Ustaya sorulacak sorular
- Alet, süre ve maliyet: veri varsa aralık + kaynak + tarih; yoksa **güncel veri yok**
- Kaynak adresi ve erişim tarihi
- Ayrı uzman onayı yoktur; metin ön bilgidir

Fiyat bir servis teklifi değildir. **Fotoğraf adımları** isteğe bağlıdır; rehber fotoğrafsız da okunur. Video bu sürümde boş kalabilir.

Otomobilde klima, polen filtresi, silecek, yağ lambası ve yüksek voltaj belirtileri vardır. Motosiklette bunlardan bazıları gizlenir; örnek hava filtresi maddesi görünür. Sökme adımı yoktur.

## Bakım takvimi

**Bakım** sekmesi için önce araç ekle. Takvim, yayınlanmış aralık ve senin kaydınla dolar. Aralık yoksa **güncel veri yok** yazar.

Kalemler:

- Zorunlu: motor yağı, filtre, buji, fren hidroliği, soğutma sıvısı, kayış / zincir
- İyi olabilecekler: lastik, akü

Durumlar: yaklaşan, gecikmiş, sırası gelmedi, son bakım kaydı yok. Aralık üretici kaynağı veya tahmin olarak işaretlenir. Ağır kullanım aralığı kısaltabilir; bu not ön bilgidir.

Bir kaleme gir:

1. Yapıldığı tarihi yaz
2. Kilometreyi yaz
3. İstersen açıklama ve fotoğraf ekle (JPEG / PNG / WebP, 2 MB altı)
4. **Tamamlandı olarak kaydet**

Kayıt varsayılan olarak özeldir. **Toplulukta görünür** açılırsa işlem, tarih ve km görünür; plaka, şasi ve konum yazılmaz.

Kilometre geri gitmiş görünüyorsa hesap durur. Geçmiş kaydı düzenleyebilir, paylaşımı kapatıp açabilirsin.

Hatırlatma izni bağlamsal istenir. İzin yoksa yaklaşan bakım uygulama içinde kalır. Test hatırlatması da aynı kurala uyar.

## Bildirimler

Ana sayfadan **Bildirimler**i aç. Türler ayrı ayrı kapanır:

- Bakım hatırlatması
- Yorum bildirimi
- Mesaj bildirimi
- Abonelik bildirimi
- Anlık bildirim (push; varsayılan kapalıdır)

Kapalı tür için bildirim yazılmaz. Bakım tercihini kapatırsan gecikmiş bakımı kaçırabilirsin. Kritik güvenlik uyarısı bu tercihlere bağlı değildir.

## Topluluk

**Profil → Topluluk** veya **Sohbet → Topluluk akışı**. 18 yaş beyanı gerekir.

Gönderi türleri: araç deneyimi, soru, bakım veya onarım günlüğü, ipucu. Başlık ve metin yaz. **Toplulukta paylaş** kapalı başlar; paylaşmadan gönderi yalnız sende durur.

Araç etiketi için o aracın paylaşımını önce aç. Fotoğraf isteğe bağlıdır. Plaka veya yüz görünüyorsa yükleme; gerekirse görüntüyü bulanıklaştır.

Akışta gönderiyi aç, beğen, kaydet, yorum yaz, yanıtla. Kendi gönderini düzenle, paylaş veya sil. Başkasının içeriğini şikâyet et, yazarı sessize al veya engelle. Şikâyet için gerekçe gerekir.

Kullanıcı gönderisi deneyimdir; profesyonel teşhis veya servis onayı değildir. Kesin teşhis, kesin fiyat, taciz, spam ve kişisel veri yasaktır.

## Sohbet

**Sohbet** sekmesi 18 yaş beyanı ve sorumluluk metnini ister. Uçtan uca şifreleme yoktur; şikâyet edilen mesaj moderasyon için okunabilir.

1. Karşı tarafın kullanıcı adını yaz
2. **Sohbet aç**
3. Mesajı yazıp **Gönder**

Kendi mesajında gönderildi, iletildi veya okundu görünür. Konuşmayı arşivle, arşivden çıkar veya sil. Son mesajı şikâyet et veya kişiyi engelle. Engel varken mesaj gitmez. Çok sık yazınca kısa süre beklemen istenir.

## Premium

**Profil → Premium**. Paket karşılaştırması vardır. Kesin teşhis satılmaz.

Ücretsiz kalanlar:

- Güvenlik uyarıları
- Kendi araç, kilometre ve bakım kaydın
- Temel hatırlatma
- Arıza ön değerlendirmesi
- Katalogdaki örnek araçlar

Premium ayrıcalıkları (yetki sunucuda doğrulanır):

- Servis öncesi özet
- Ek hatırlatma görünümü

Fiyat, deneme süresi ve lisanslı katalog için şu an **güncel veri yok** yazabilir. Satın almadan önce yenileme ve iptal metnini oku. İptal App Store veya Google Play’dendir. Uygulama kart bilgisi istemez.

Mağaza anahtarı yoksa canlı satış kapalıdır. Cihazdaki işaret yetki vermez; durum sunucu kaydından okunur.

## Profil, gizlilik ve hesap

**Profil**de görünen ad, kullanıcı adı, kısa tanıtım ve fotoğrafı kaydet. Kullanıcı adı 3–20 karakter; küçük harf, rakam ve alt çizgi. Tanıtım en fazla 160 karakter. Profil görünürlüğü kapalı başlar.

Fotoğraf JPEG, PNG veya WebP ve 2 MB altında olmalıdır. Konum bilgisi yüklemeden çıkar.

**Ayarlar:** tema (sistem, açık, koyu), topluluk kuralları, destek. Yönetici hesabında katalog, arıza içeriği, bakım kaynakları, moderasyon ve metrik kısayolları görünür.

**Gizlilik tercihleri:** her araç için paylaşım anahtarları ve engel listesi. Paylaşım kapalı başlar.

**Çıkış yap** oturumu kapatır.

**Hesabı sil** geri alınmaz. Silinenler: profil, fotoğraf, araçlar, kilometre, engeller, gönderi, yorum ve mesaj. Aktif abonelik varsa ücret bu silmeyle kesilmez; iptali mağazadan yap.

Destek için ayrı e-posta adresi yoktur. Şikâyet ve hesap işleri uygulama içinden yürür.

## Sık karşılaşılan durumlar

| Durum | Ne yap |
|---|---|
| Henüz araç yok | Araç sekmesinden ilk aracı ekle |
| Katalogda yok | Kayıt durur; şema ve parça uyumu sözü verilmez |
| Güncel veri yok | Aralık, fiyat veya neden henüz kayıtlı değildir; uydurma sayı bekleme |
| Kritik belirti | Tamir etme. Güvenli dur, uzman veya yol yardımı çağır |
| Galeri izni yok | Medyasız devam et |
| Çevrimdışı | Bağlantı gelince yeniden dene; önizleme kaydı cihazda durabilir |
| E-posta doğrulanmadı | Gelen kutu ve gereksiz klasörünü kontrol et; bağlantıyı yeniden gönder |
| Çok deneme | Bir süre bekle, sonra yeniden dene |

## Kısa kontrol listesi

1. Sorumluluk ve yaş kutularını işaretleyerek hesap aç
2. Aracını ekle, kilometreyi yaz
3. Kontrol listesini park halinde doldur
4. Belirti için arıza akışını dene; kritik uyarıda tamir adımı olmadığını gör
5. Bir bakım kaydı gir
6. Paylaşımı kapalı bırakmak istiyorsan gizlilik anahtarlarına dokunma
7. İstersen Profil → Hesabı sil ile hesabı kaldır

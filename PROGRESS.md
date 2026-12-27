# İlerleme günlüğü

Bu dosya oturumlar arasında devir notu olarak tutulur. Her önemli değişiklikten sonra güncellenir. Yeni bir sohbet açıldığında önce bu dosyayı okuyun.

## Genel kurallar (kullanıcı kararları)

- Soru azaltma yasak. Yalnızca hatalı, belirsiz veya birbirine benzeyen sorular değiştirilir.
- Her soruda ipucu ve çözüm bulunur; konu anlatımı öğrenme bölümünde yer alır.
- Yasaklı bağlamlar: zar, süt kutusu, kibrit, hediye paketi (kırmızı kurdele), makas/kâğıt temelli 5. uygulama alanı.
- Görseller soruda verilen bilgiyi gösterir; görsel cevabı veya formülü vermez.
- Kare prizma görselleri dik (yüksek) olmalı, küpe benzememeli.
- Saçma veya niteliksel sorular yasak.
- Ders kitabı PDF'leri GitHub'a eklenmez: repo herkese açık GitHub Pages sitesidir ve MEB kitapları telifli. Kaynak materyaller `google_drive/` klasöründe tutulur (`.gitignore`'da).
- Çalışma dalı: `arena/13ed407b-emr7-lect` (`arena/38ee8f2a-emr7-lect`'ten, `23a476e` tabanından türedi; önceki daldaki iş cherry-pick ile taşındı). Yalnızca bu dala commit ve push yapılır; `main`'e doğrudan yazılmaz.

## Matematik: hacim ve birim çevirme (MAT.7.4.5, MAT.7.4.6)

### Durum

- Hafta 10 (hacim bağıntısı) ve hafta 11 (birim dönüşümü, prizma problemleri) içerikleri `matematik-kitap.js` ve `matematik-content.js` içinde **baştan düzeltildi** (2026-12-27): her soru ders kitabı PDF'leri (pypdf ile okundu, hacim bölümü s. 134–156) ile karşılaştırıldı; soru sayısı azaltılmadı (hafta 10 practice 9, hafta 11 practice 11; etkinlik toplamı 290 korundu). Konu anlatımı ÖĞRENELİM aşamalarında; her soruda ipucu ve çözüm var.
- Düzeltmeler: benzer sorular (eski 10-Q1/Q6, 10-Q4/Q5, 11-Q2/Q3/Q5/Q6/Q11 kalıpları) farklı kitap kalıpları ve birbirinden ayrı günlük hayat bağlamlarıyla değiştirildi; yasak bağlamlar (zar, süt kutusu, kibrit, hediye paketi/kurdele, makas/kâğıt) hafta 10–11'den kaldırıldı (content'teki zar ve süt kutusu kontrol soruları da değiştirildi). Görseller yalnız verilen bilgiyi gösteriyor (formül/cevap basan hacim, birim-merdiven ve litre-küp görselleri sorularda kullanılmıyor; olumsuz/eksik ayrıtlı görsellerde ölçü gizleniyor). Kare prizma görselleri dik (yüksek) seçildi.
- Kitabın PROBLEM 1–4 kalıpları hafta 11 uygulamaya eklendi: PROBLEM 1 (konteyner + kare prizma kutu, taban 2 dm × yükseklik 15 dm), PROBLEM 2 (yan yüzü 20×30 cm kare prizma, iki olası ayrıt üçlüsü ve vernik maliyeti; kâğıt/kumaş yerine vernik bağlamı), PROBLEM 3 (akvaryumda kum + ek su), PROBLEM 4 (diş fırçalama israfı → şehir tasarrufu → havuz) ve PROBLEM aşamasındaki olimpik havuz.
- Römork sorusu (hafta 11 ÖĞRENELİM): cevap **32**. Üstten görünüm 6×3 = 18 hücre; önden 4 kat; yandan katmanlar 6, 5, 4, 2 balya. Balyalar havada durmadığı için en az 32 (21 hesabı yanlıştı, kullanılmıyor).
- Denetimler geçti (2026-12-27): `node --check` (iki dosya), `check-matematik-content.js`, `check-matematik.js`, `check-matematik-layout.js`, `check-static.py`, `check-secrets.py`, `check-science.js`, `check-social-studies.js`, `check-qr-inventory.js`, `check-turkce-extras.js`, `git diff --check`.
- Sol panel kaydırma düzeltmesi (2026-12-27): matematik ve din sol panelleri `sticky` idi ama yükseklik sınırı yoktu; panel ekrandan uzun olduğu için alt haftalara sağ sayfanın sonuna gitmeden ulaşılamıyordu. `.math-nav` ve `.din-nav` artık `max-height:calc(100vh - 28px); overflow-y:auto` ile kendi içinde kayıyor (Fen/Sosyal/Türkçe panelleri zaten böyleydi). CSS sürüm numaraları artırıldı (`matematik.css?v=20`, `din.css?v=2`). Römork saman balyası sorusu ÖĞRENELİM'de korundu (cevap 32).
- Anlatıcı (2026-12-27): hafta 10–12'deki **her etkinlik sorusuna** görünür bir "Konuyu hatırlayalım — örnekle" kutusu eklendi (`q()` beşinci argümanı `explain`; `matematik-etkinlikler.js` etkinliğe taşır, `matematik-etkinlik.js` kartta soru ve şeklin altında basar). Anlatıcı, sorudaki sayılarla değil farklı sayılı küçük bir örnekle aynı yöntemi gösterir; cevap anahtarı değildir. Denetçi (`scripts/check-matematik-content.js`) 10–12. haftalarda anlatıcıyı (≥60 karakter) zorunlu tutar ve dizgisini denetler. 13–15. haftalara anlatıcı eklenmesi sonraki adımdır.
- Şekil–metin uyumu (2026-12-27): dereceli kap görseli artık `seviye1`/`seviye2` seçenekleriyle sorudaki iki seviyeyi aynen çizer ve dönüşüm kimliği basmaz. `olculu-cisim` ve `kup-ayrit` görselleri artık `gizli: true` ile bütün cisim türlerinde ölçü yerine `?` gösterir; cevabı veren boyutlar gizlendi (konteyner kutusu, ahşap kutu, kalemlik, olimpik havuz, zeytinyağı şişesi, beton mikseri tamburu, ölçü kabı, meyve suyu şişesi, hacmi verilen küp). Diş fırçalama sorusunun yanlış kullanılan dereceli kap görseli olimpik havuz görseliyle değiştirildi. Eski hafta 12'deki hatalar da giderildi: uç değer ekleme sorusunda yanlış yazılan ortanca ($10{,}5$ yerine $11$) düzeltildi; iki grubun tek sayı doğrusunda gösterildiği şekil kaldırıldı; yalnız ribaunt gösteren şekilli soru baştan yazıldı.
- Hafta 12 baştan yazıldı (2026-12-27, kitap s. 157–175): istatistiksel araştırma süreci (araştırma sorusu belirleme, veri toplama ve analize hazırlama, analiz/görselleştirme/özetleme, yorumlama ve karar verme), veri türleri (kategorik, nicel kesikli, nicel sürekli), evren–örneklem, kişisel veri gizliliği ve özetleme aracı seçimi (ortalama/ortanca/tepe değer/açıklık). Kitap okuma verisi (26 öğrenci) ısınmada: ortanca $230{,}5$, tepe değer $225$, ortalama yaklaşık $246$ sayfa. PROBLEM aşaması glütensiz makarna fiyatı araştırması (ortanca 26 TL; 85 TL uç değeri ortalamayı yanıltır). Performans görevi "Kendi araştırmanı planla ve yürüt" oldu. Etkinlik toplamı 291 (hafta 12: 22 etkinlik).
- Denetimler geçti (2026-12-27, anlatıcı + hafta 12): `node --check` (değişen tüm JS), `check-matematik-content.js`, `check-matematik.js`, `check-matematik-layout.js`, `check-static.py`, `check-secrets.py`, `check-science.js`, `check-social-studies.js`, `check-qr-inventory.js`, `check-turkce-extras.js`, `git diff --check`. Ayrıca hafta 10–12 sorularının tümünde ipucu/anlatıcı dizgisi ve aritmetik ayrıca doğrulandı.

### Hafta 10 uygulama aşaması (9 soru)

1. Malzeme kasası iç hacmi (36×24×20 cm)
2. Eş küplerle katman sayımı (taban 6×4, 3 kat)
3. İki deponun kapasite karşılaştırması (eş tuğla, fark)
4. Su deposunda hacimden yükseklik bulma (ters bağıntı)
5. Kare prizma (2×2×5) ve küp (3³) hacimleri
6. Cam fanusta hacimden ayrıt bulma (1000 cm³ → 10 cm, görselde ölçü gizli)
7. 18 eş küple kaç farklı prizma (kitap s. 141)
8. Kesilmiş prizma: 8×7×5, kalan 244 br³ → kesilen 36 br³ (kitap s. 143)
9. Kare prizmada ayrıt değişimi yargıları (yükseklik 2 kat → hacim 2 kat doğru; üç ayrıt 2 kat → 2 kat yanlış, 8 kat)

### Hafta 11 uygulama aşaması (11 soru)

1. Su deposu 3 m³ → dm³, cm³ ve litre (iki adım dönüşüm)
2. Meyve suyu şişesi 2 L → 200 mL bardak sayısı ve cL toplamı (×10 basamağı)
3. PROBLEM 1: konteyner (2×3×6 m) + 600 kare prizma kutu → taban 2 dm, yükseklik 15 dm
4. PROBLEM 2: yan yüzü 20×30 cm ahşap saklama kutusu, iki olası durumda yüzey alanı ve vernik maliyeti (160 TL / 210 TL)
5. PROBLEM 3: akvaryum (40×25×30 cm, 20 L su, kumla seviye +0,5 cm) → kum 500 cm³, ek su 9,5 L
6. Su kabı 60 cm × 50 cm × 0,4 m → 120 L (karma birimler)
7. Kalemlik: taban 5 cm kare prizma, hacim 1 dm³ → yükseklik 40 cm (kitap s. 146 kalıbı, dik kare prizma)
8. Dereceli kapla metal parçası hacmi (150 → 230 mL; 80 cm³ = 0,08 dm³)
9. Sebze yatağı 2 m × 1,5 m × 35 cm, 60 dm³ paket → en az 18 paket, artan 30 dm³
10. PROBLEM 4: diş fırçalama israfı → kişi/gün 20 L, 500 bin kişilik şehirde günde 10000 m³ = 4 olimpik havuz
11. Kitap kolisi ücreti (50×30×80 cm koli, 120 dm³; 25 koli, %10 indirim → 2025 TL; kitap s. 156 kalıbı)

### Ders kitabı kaynağı

- Dosyalar: `kaynak/matematik-7-1/matematik7-1_compressed_5.pdf` (kitap s. 121–150) ve `kaynak/matematik-7-1/matematik7-1_compressed_6.pdf` (s. 151–180). Hacim bölümü s. 134–156. Dosyalar GitHub reposunda; repo herkese açık olduğu için GitHub Pages üzerinden de erişilebilir (kullanıcı kararı).
- Orijinal yükleme yolu: `/tmp/arena-coding-uploads/` (oturumlar arasında kalıcı olmayabilir).
- Google Drive'da `matematik7-1` araması sonuç vermedi.
- Kitabın hacim bölümünden alınan soru tipleri: eş nesnelerle hacim, katman yöntemi, kesilmiş prizma, ayrıt değişimi (D/Y), m³–litre, birim merdiveni, dereceli kapla cisim hacmi, sebze yatağı, akvaryumda kum, diş fırçalama israfı, PROBLEM 1–4 (konteyner, takı kutusu, akvaryum, olimpik havuz).

### Bilinen sorunlar (sonraki oturumda düzeltilecek)

1. GeoGebra ve sahne çizimleri tarayıcıda doğrulanmadı (ortamda tarayıcı yok); hafta 10–11'deki yeni ölçü görsellerinin (özellikle çok ince dik kare prizmalar ve 1 birimlik küçük küpler) canlı görünümü kontrol edilmeli.
2. Dereceli kap görseli (`olcek-kap`) seviye değerlerini soruya göre gösteremiyor ve sağında hazır eşitlikler yazıyor; hafta 11 uygulamadaki iki dereceli kap sorusunda bu görsel kullanılıyor. Uygun olursa şekil motoruna seviyesi ayarlanabilen bir dereceli kap eklenmeli.
3. Hafta 11 DÜŞÜN-TARTIŞ-AÇIKLA'daki dört soru (yakıt deposu sıralama, taşan su, 12 L altı kaplar, m³→mm³ zinciri) bilinçli olarak görselsiz metin sorusu; denetim tartışma bölümünü görsel zorunluluğundan muaf tutuyor.

### Sonraki adımlar

1. Commit ve push (yalnız `arena/56ddd783-emr7-lect`), PR aç, kullanıcı onayıyla birleştir.
2. GeoGebra canlı doğrulaması (tarayıcı gerekir); hafta 10–11 sayfalarının mobil görünümü.

## Diğer dallar

- Uzak depoda eski `arena/*` dalları var. Başka oturumların dalları olabileceği için bu oturumdan silinmedi. Birleştirilmiş ve artık gerekmeyenler kullanıcı onayıyla silinmeli.


## 2026-12-27 güncellemesi (dal: `arena/a016450f-emr7-lect`, taban `origin/main` 99e870f / PR #50)

Hafta 11 ve 12 konu anlatımları "soru üstünde anlatım" biçimine çevrildi; şekil tekrarı azaltıldı.
Tüm denetimler geçti (content 291 soru, matematik, layout, static, secrets, science, social, din, qr, turkce).

### Figür motoru (`matematik-figure.js`, `veri-nokta`)
- `mark: 'median'` sıralama üzerinden ortanca noktalarını kırmızı işaretler ve "ortanca" etiketi çizer (çift sayıda iki orta nokta).
- `mark: 'mode'` en sık değeri/tepe değerleri işaretler.
- `options.min` ekseni verilen değerden başlatır; uzun etiketler 3 kademeli dizilir (boy verisinde etiket çakışması yok).
- Doğrulama: median [16,9,12,20,14]→14; çift sayıda [8,10,10,12,15,40]→[10,12]; mode [5,5,7,9,9,9,12]→üç 9.

### Hafta 11 learn (soru üstünde anlatım)
- Başlıklar kutu başlıklarıyla eşleşir: Geçiş (1 m³ kaç dm³), Eşlik (ayrıtı 2 dm küp kaç litre), Düzgün olmayan cisim (su seviyesi farkı); araya 2,5 m³ kaç litre soru-bloğu eklendi.
- Römork bloğu ve ilk iki check aynen korundu; yeni check: iç ölçüleri 40×25×20 cm kabın hacmi 20 L.
- Explore adımları 1 ve 3'teki küp şekilleri kaldırıldı (tekrar azaltma); içerik tarafında summary/examples/points/terms soru üstünde anlatıma çevrildi (508 kelime).
- Denetçi notu: bilgi kutusu başlığı, bloğun `heading` başlangıcıyla birebir eşleşmeli.

### Hafta 12 (baştan yazıldı, 22 etkinlik)
- Terim terim anlatım: aritmetik ortalama, ortanca, tepe değer, açıklık — her biri çözümlü örnek soru üstünde; ardından veri türleri (kategorik/nicel), evren-örneklem ve kişisel veri.
- Yatay eksen tekrarı ve çocuk boyu sorusu kaldırıldı; basketbol sütunları, ekran süresi, sıcaklık, kantin bekleme, makarna fiyatı gibi farklı bağlamlar kullanıldı.
- Ortanca/tepe işaretli sorular: warmup median 225, mode 225; learn check median 14, açıklık 12; hepsi hesapla doğrulandı.
- İçerik tarafı (summary/examples/points/terms) aynı yapıyla güncellendi (453 kelime); terimler: Aritmetik ortalama, Ortanca (medyan), Tepe değer, Açıklık.

### Bilinen kalan işler
- GeoGebra/sahne canlı görünümü ve mobil görünüm hâlâ tarayıcısız doğrulanamadı.
- `index.html` sürümleri: figure v17, kitap v23, content v11.

## 2026-12-27 devamı (aynı dal, PR #51 sonrası)

- `veri-nokta` çarpışma düzeltmesi: noktalar x konumunu koruyup soldan sağa en alçak uygun sıraya diziliyor; sıkışık veride yarıçap uyarlanıyor (6→4). Ortanca/tepe etiketi eksenin altına taşındı; işaret çizgisi noktaların arkasında. 12. hafta şekillerinde nokta/yazı çakışması kalmadı (yapay denetim + yerleşim denetimi).
- Adres yönlendirmesi: `?subject=matematik&week=12` biçimi. Ders değişimi `subject` parametresini, hafta seçimi `week` parametresini yazar; yenileme aynı ders+haftayı açar. Fen/Sosyal'de hafta düğmesi tıklanarak geri yüklenir. Türkçe'nin mevcut `?week=` odak modu korundu.

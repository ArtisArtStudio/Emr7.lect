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
- Çalışma dalı: `arena/38ee8f2a-emr7-lect`. Yalnızca bu dala commit ve push yapılır; `main`'e doğrudan yazılmaz.

## Matematik: hacim ve birim çevirme (MAT.7.4.5, MAT.7.4.6)

### Durum

- Hafta 10 (hacim bağıntısı) ve hafta 11 (birim dönüşümü, prizma problemleri) içerikleri `matematik-kitap.js` ve `matematik-content.js` içinde.
- PR #48 ile `main`'e birleştirildi (`2286279`). Dal içeriği `main` ile aynı.
- Römork sorusu (hafta 11 PROBLEM): cevap **32**. Üstten görünüm 6×3 = 18 hücre; önden 4 kat; yandan katmanlar 6, 5, 4, 2 balya. Balyalar havada durmadığı için en az 32 (21 hesabı yanlıştı, kullanılmıyor).

### Hafta 10 uygulama aşaması (9 soru)

1. Hacmi 120 br³, taban 24 br² → yükseklik
2. Küp hacmi 125 br³ → ayrıt
3. 18 eş küple prizmalar
4. Ayakkabı kutusu iç hacmi (cm³)
5. Pastane çikolata kutusu (katman ve sayı)
6. 6×4×5 br kutu, katman yöntemi
7. Su deposu yükseklik değişimi (m³ artışı)
8. Kesilmiş prizma: kalan hacim 244 br³ → kesilen 36 br³
9. Kare prizma ayrıtları 2 katına → hacim 8 katı

### Hafta 11 uygulama aşaması (11 soru)

1. 2 m³ → L
2. 450 mL → cm³
3. Kutunun hacmi ve dış yüzey kâğıdı
4. Buzdolabı dondurucu (litre)
5. İlaç şişesi 250 mL / 5 mL
6. Akvaryum 50×30×30 cm, 10 L boşaltma
7. Termos küp 15 cm → litre
8. Sulama bidonu 20×20×25 cm, 1 m³ kaç bidon
9. Akvaryuma kum, su seviyesi 0,5 cm → kum hacmi
10. Sebze yatağı 2 m × 1,5 m × 40 cm, paket sayısı (60 dm³)
11. Diş fırçalama israfı, 4 kişi 30 gün (m³)

### Ders kitabı kaynağı

- Dosyalar: `kaynak/matematik-7-1/matematik7-1_compressed_5.pdf` (kitap s. 121–150) ve `kaynak/matematik-7-1/matematik7-1_compressed_6.pdf` (s. 151–180). Hacim bölümü s. 134–156. Dosyalar GitHub reposunda; repo herkese açık olduğu için GitHub Pages üzerinden de erişilebilir (kullanıcı kararı).
- Orijinal yükleme yolu: `/tmp/arena-coding-uploads/` (oturumlar arasında kalıcı olmayabilir).
- Google Drive'da `matematik7-1` araması sonuç vermedi.
- Kitabın hacim bölümünden alınan soru tipleri: eş nesnelerle hacim, katman yöntemi, kesilmiş prizma, ayrıt değişimi (D/Y), m³–litre, birim merdiveni, dereceli kapla cisim hacmi, sebze yatağı, akvaryumda kum, diş fırçalama israfı, PROBLEM 1–4 (konteyner, takı kutusu, akvaryum, olimpik havuz).

### Bilinen sorunlar (sonraki oturumda düzeltilecek)

1. Sorularda hatalar ve benzerlikler hâlâ var. Özellikle:
   - Hafta 10 Q1 ve Q6 (hacim–taban–yükseklik kalıbı) benzer.
   - Hafta 10 Q4 ve Q5 (kutu / çikolata) benzer.
   - Hafta 11 Q3, Q6, Q11 (hacim → litre) ve Q2, Q5 (mL dönüşümü) benzer.
   - Her soru kitapla tek tek karşılaştırılıp düzeltilmeli.
2. Kitabın PROBLEM 1–4 bölümlerinden yalnızca olimpik havuz eklenmiş durumda. En az üçü günlük hayat bağlamında eklenmeli.
3. Her soru için ayrı konu anlatımı yok; mevcut öğrenme aşamaları kapsıyor.
4. GeoGebra ve sahne çizimleri tarayıcıda doğrulanmadı (ortamda tarayıcı yok).

### Sonraki adımlar

1. Hafta 10 ve 11 sorularını kitap kalıplarıyla karşılaştır; benzerleri değiştir, hataları düzelt. Soru sayısını azaltma.
2. PROBLEM bölümlerinden en az üçünü günlük hayat bağlamında ekle.
3. Denetimleri çalıştır: `scripts/check-matematik-content.js`, `scripts/check-matematik.js`, `scripts/check-matematik-layout.js`, `scripts/check-static.py`, `scripts/check-secrets.py`, `node --check`, `git diff --check`.
4. Commit ve push (yalnız `arena/38ee8f2a-emr7-lect`), PR aç, kullanıcı onayıyla birleştir.
5. GeoGebra canlı doğrulaması (tarayıcı gerekir).

## Diğer dallar

- Uzak depoda eski `arena/*` dalları var. Başka oturumların dalları olabileceği için bu oturumdan silinmedi. Birleştirilmiş ve artık gerekmeyenler kullanıcı onayıyla silinmeli.

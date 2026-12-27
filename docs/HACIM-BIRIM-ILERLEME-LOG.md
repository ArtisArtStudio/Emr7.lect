# Hacim ve Birim Çevirme (MAT.7.4.5, MAT.7.4.6) — İlerleme Günlüğü

Bu dosya sonraki sohbetlerin devam edebilmesi için tutulur. Her tur sonunda güncellenir.
Son güncelleme: 2026-10-21 (oturum tarihi).

## 1. Kapsam

- Ünite 10 (hafta 10): hacim bağıntısı, birim küp, prizma hacmi, bileşik cisim.
- Ünite 11 (hafta 11): hacim ölçme birimleri, m³ / dm³ / cm³ / mm³, L / mL dönüşümleri, prizma problemleri.
- Hedef öğrenci: konuyu hiç anlamamış, sınava hazırlanıyor (1. sınav 5 Kasım 2026).
- Kullanıcı kuralları:
  - Soru azaltma yasak; yalnızca hatalı veya birbirine benzeyen sorular değiştirilir.
  - Her soruda ipucu ve çözüm bulunur; konu anlatımı öğrenme bölümünde yer alır.
  - Günlük hayat soruları çeşitli bağlamlarda olmalı; aynı kalıp tekrar etmemeli.
  - Yasaklı bağlamlar: zar, süt kutusu, kibrit, hediye paketi (kırmızı kurdele), makas/kâğıt temelli 5. uygulama alanı.
  - Görseller soruda verilen bilgiyi gösterir; görsel cevabı veya formülü vermez.
  - Kare prizma görselleri dik (yüksek) olmalı, küpe benzememeli.

## 2. Ders kitabı kaynağı

- Kaynak: `matematik7-1` PDF'leri, yalnızca bu oturuma yüklenmiş dosyalar.
  - Yerel konum: `/tmp/arena-coding-uploads/matematik7-1_compressed_5.pdf` (kitap s. 121–150)
  - Yerel konum: `/tmp/arena-coding-uploads/matematik7-1_compressed_6.pdf` (kitap s. 151–180)
  - Hacim bölümü: s. 134–156 (hacmi eş nesnelerle yorumlama, hacim bağıntısı, hacim ölçme birimleri, prizma problemleri).
- Drive: `google_drive` bağlı, ancak `matematik7-1` araması 0 sonuç döndü; "matematik/DKAB/sosyal" araması yalnızca ilgisiz bir dosya (`02_OPS_Sosyal_2Donem_2Yazili_Sinif6_Deneme.pdf`) buldu. Yani kitabın Drive'da bir konumu bilinmiyor.
- Not: `/tmp` oturumlar arasında kalıcı olmayabilir. Kitap dosyalarının kalıcı kopyası için kullanıcıdan Drive'a yükleme veya yol bilgisi istenmeli.
- Metin çıkarımı: `pypdf` (sanal ortam `/tmp/venv2`). Çıkarılan metin `/tmp/kitap_hacim.txt` (kalıcı değil).

Kitaptan alınan soru tipleri (özgün metin kopyalanmadı):
- Hacmi eş nesnelerle yorumlama (kutu kapasitesi, birim küp sayımı)
- Katman yöntemi: taban küp sayısı × katman sayısı
- Kesilmiş prizma: büyük hacim − kesilen = kalan hacim
- Kare prizma / küp hacmi ve ayrıt değişiminin hacme etkisi
- Ayrıt değişimi D/Y soruları (2 katına çıkma, 8 katına çıkma)
- Metreküp / litre karşılaştırması (durum tablosu)
- Birim merdiveni (×1000, ÷1000) ve 1 dm³ = 1 L
- Dereceli kapla düzgün olmayan cismin hacmi (taşan su)
- Sebze yatağı (2 m × 1,5 m × 40 cm, 60 dm³ paket)
- Akvaryum: kum eklenince su seviyesi yükselmesinden kum hacmi
- Diş fırçalama su israfı (5 L/dk, 2 dk, günde 2 kez)
- PROBLEM 1–4: konteyner ve kutu (dm), takı kutusu kumaş maliyeti, akvaryum kum/su, olimpik havuz

## 3. Repodaki durum

- Dosyalar: `matematik-kitap.js` (ünite 10 ~1821–1990, ünite 11 ~2020–2290), `matematik-content.js` (hafta 10 ~661, hafta 11 ~731), `matematik-geogebra.js`, `matematik-sahne.js`, `matematik-figure.js`.
- Hafta 10 uygulama aşaması (`practice`): 9 soru.
  1. Hacmi 120 br³, taban 24 br² → yükseklik (`hacim`)
  2. Küp hacmi 125 br³ → ayrıt (`kup-ayrit`)
  3. 18 eş küple prizmalar (`prizma`)
  4. Ayakkabı kutusu iç hacmi (`olculu-cisim`)
  5. Pastane çikolata kutusu (`olculu-cisim`)
  6. 6×4×5 br kutu, katman yöntemi (`hacim`)
  7. Su deposu yükseklik değişimi (`olculu-cisim`)
  8. Kesilmiş prizma, kalan hacim 244 br³ → kesilen 36 br³ (`olculu-cisim`)
  9. Kare prizma ayrıtları 2 katına → hacim 8 katı (`prizma`)
- Hafta 11 uygulama aşaması (`practice`): 11 soru.
  1. 2 m³ → L (`birim-merdiven`)
  2. 450 mL → cm³ (`olcek-kap`)
  3. Kutu hacmi + yüzey kâğıdı (`olculu-cisim`)
  4. Buzdolabı dondurucu litre (`olculu-cisim`)
  5. İlaç şişesi 250 mL / 5 mL (`olcek-kap`)
  6. Akvaryum 50×30×30, 10 L boşaltma (`olculu-cisim`)
  7. Termos küp 15 cm → litre (`kup-ayrit`)
  8. Sulama bidonu 20×20×25 cm, 1 m³ kaç bidon (`olculu-cisim`)
  9. Akvaryuma kum, su seviyesi 0,5 cm → kum hacmi (`olculu-cisim`)
  10. Sebze yatağı 2 m × 1,5 m × 40 cm, paket sayısı (`olculu-cisim`)
  11. Diş fırçalama israfı, 4 kişi 30 gün (`olcek-kap`)
- Römork (fotoğraftaki soru, hafta 11 PROBLEM aşaması): cevap **32**. Gerekçe: üstten 18 hücre, önden 4 kat, yandan katman dilimleri 6/5/4/2. Balyalar havada durmadığı için en az 32. (21 hesabı yanlıştı; kullanılmıyor.)
- Denetim: `check-matematik-content.js`, `check-matematik.js`, `check-matematik-layout.js` geçti. Figür render: 66 şekil, hata yok.

## 4. Git ve PR durumu

- Çalışma dalı: `arena/38ee8f2a-emr7-lect`.
- Son commit'ler: `0b82d84` (hacim soruları), `ca0d981` (main ile eşitleme; ağaç main ile aynı).
- PR #48 ("Hacim ve birim çevirme: hafta 10–11 sorular, ipuçları ve günlük hayat uygulamaları") squash ile birleştirildi → `main` = `2286279`.
- PR #46 ve #47 de birleştirilmişti.
- GitHub: dal `main`'e göre "10 commit ahead" (geçmiş farkı, içerik farkı yok). Zorla push gerektirdiği için düzeltilmedi; kullanıcı onayı bekleniyor.
- Pages: `main` kaynağı, son derleme `2286279` başarılı.
- Yerel `main` referansı eski; yerel depo sığ klon.

## 5. Bilinen sorunlar / açık işler

1. Sorularda hâlâ hatalar ve benzerlik var (kullanıcı şikâyeti). Özellikle:
   - Hafta 10 Q1 (120 br³ / 24 br²) ile Q6 (katman yöntemi) benzer; Q4 ile Q5 kutu/çikolata benzer.
   - Hafta 11 Q3 ile Q6 ve Q11 hacim-litre kalıbı; Q2 ile Q5 mL dönüşümü benzer.
   - Her soru kitaptaki kalıplarla tek tek karşılaştırılıp hatalar düzeltilmeli.
2. Kitap PROBLEM 1–4 (konteyner, takı kutusu, akvaryum, olimpik havuz) tam olarak eklenmedi; yalnız hafta 11 "Olimpik havuz" problemi mevcut.
3. Konu anlatımı: her soru için ayrı kısa anlatım yok; mevcut `learn` aşamaları kapsıyor. Kullanıcı isterse eklenecek.
4. GeoGebra / sahne doğrulaması tarayıcıda yapılmadı (ortamda tarayıcı yok).
5. Diğer dalların temizliği: kullanıcı isteği var, ancak başka oturumların dalları olabilir. Silme işlemi için kullanıcı onayıyla yalnızca birleştirilmiş ve tamamen eski olanlar listelenip silinmeli.
6. Kitap PDF'lerinin kalıcı konumu belirsiz (`/tmp`). Kullanıcıdan Drive yolu veya yeniden yükleme istenmeli.

## 6. Sonraki adımlar

1. Hafta 10 ve 11 sorularını kitap kalıplarına göre tek tek gözden geçir; benzerleri değiştir, hatalı ifadeleri düzelt (soru sayısını azaltma).
2. Kitabın PROBLEM 1–4 bölümlerinden en az üçünü günlük hayat bağlamında ekle.
3. Denetimleri çalıştır (`check-matematik-content.js`, `check-matematik.js`, `check-matematik-layout.js`, `check-static.py`, `check-secrets.py`, `node --check`, `git diff --check`).
4. Commit + push (yalnız `arena/38ee8f2a-emr7-lect`), PR aç, kullanıcı onayı ile birleştir.
5. GeoGebra canlı doğrulaması (tarayıcı gerekir).

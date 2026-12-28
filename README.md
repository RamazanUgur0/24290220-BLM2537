# Rotam Türkiye

Türkiye'yi gezerken rota arayan veya kendi rotasını paylaşmak isteyen kullanıcılar için hazırlanmış bir gezi planlama sitesidir.

- **Ders:** BLM2537 Ağ Tabanlı Programlamaya Giriş
- **Geliştiren:** Ramazan Uğur Akgün
- **Haftalık videolar:** [Google Drive klasörü](https://drive.google.com/drive/folders/1zedfxO4ja0YjDuZMIUj4itICU7IjLqlN?usp=sharing)

## Nasıl Çalıştırılır?

1. Repoyu indirin ve klasörü VS Code'da açın.
2. VS Code'da Live Server eklentisi yoksa yükleyin.
3. `index.html` dosyasına sağ tıklayıp "Open with Live Server" seçeneğine tıklayın.

Şehir verileri `js/sehirler.json` dosyasından okunduğu için site Live Server ile açılmalıdır. Dosyaya çift tıklayarak açılırsa şehir listesi yüklenmez.

## Kullanılan Teknolojiler

- HTML, CSS ve JavaScript kullanılmıştır. `sehirler.html` sayfasındaki onay kutularının tasarımı internetten hazır alınmıştır.
- Rotalar ve profil bilgileri tarayıcıda, localStorage'da saklanır. Sunucu ve veritabanı yoktur.

## Sayfalar

Her sayfada aynı header ve footer bulunur. Site telefon ve tablet ekranlarına da uyumludur.

### index.html
Sitenin ana sayfasıdır. Projeyi tanıtır. Popüler şehir kartlarından birine tıklanınca o şehir seçili olarak plan oluşturma sayfası açılır.

### sehirler.html
- 81 il bölgeye göre filtrelenebilir.
- Seçilen şehir, gün sayısı (1-3) ve kategorilere göre saatli bir gezi planı oluşturulur.
- Oluşturulan plan profile kaydedilebilir.
- Seçilen şehrin gezilecek yerleri listelenir ve içinde arama yapılabilir.

### sizlerdenGelenler.html
- Kullanıcı en az 3 duraklı kendi rotasını oluşturup paylaşabilir.
- Durak saatleri sırayla girilmezse rota kabul edilmez.
- Paylaşılan rotalar listelenir, beğenilebilir ve kaydedilebilir.

### profil.html
- İsim, kullanıcı adı, doğum tarihi ve e-posta adresi güncellenebilir.
- Paylaşılan rotalar düzenlenebilir ve silinebilir, kaydedilen rotalar görüntülenebilir.
- Rota sayıları ve önemli şehirler, rotalara göre otomatik hesaplanır.
- Mevcut şifre doğru girilirse şifre değiştirilebilir.

### kayit.html ve giris.html
Kayıt ve giriş formlarının bulunduğu sayfalardır. Kayıt olunca e-posta ve şifre localStorage'da saklanır, girişte bu bilgilerle karşılaştırılır. Şifre şifrelenmeden saklandığı için gerçek bir şifre kullanılmamalıdır.

### hakkimizda.html
Projenin amacının, kuruluş fikrinin ve sunduğu hizmetlerin anlatıldığı sayfadır.

## Kategoriler

Doğal Güzellikler, Tarihi ve Kültürel Yerler, Yeme-İçme, Eğlence ve Etkinlikler, Müze ve Sanat, Alışveriş ve Çarşılar, Açık Hava Aktiviteleri

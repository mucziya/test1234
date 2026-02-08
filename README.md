# Hatay Ek Hizmet Binası Ameliyathane Zimmet Takip Programı

## 📱 APK Olarak Kullanma (3 Farklı Yöntem)

### Yöntem 1: PWA Olarak Android'e Yükleme (Önerilen - Ücretsiz)

Bu yöntem en kolay ve ücretsiz yoldur:

1. **Dosyaları Sunucuya Yükleyin**
   - Tüm dosyaları (index.html, manifest.json, sw.js, icon-*.svg) bir web sunucusuna yükleyin
   - Ücretsiz sunucular: GitHub Pages, Netlify, Vercel

2. **Android Cihazda Açın**
   - Chrome tarayıcısı ile web sitesini açın

3. **Uygulama Olarak Yükleyin**
   - Chrome menüsü → "Uygulamaya ekle" veya "Ana ekrana ekle"
   - "Yükle" butonuna basın

4. **Sonuç**
   - Uygulama ana ekranda görünür
   - Normal APK gibi çalışır
   - Kamera, localStorage ve tüm özellikler çalışır

### Yöntem 2: Capacitor ile APK Oluşturma (Gelişmiş)

1. **Node.js Yükleyin**
   - https://nodejs.org adresinden indirin

2. **Proje Klasöründe Terminal Açın**
   ```bash
   npm install
   ```

3. **Android Studio'yu Yükleyin**
   - https://developer.android.com/studio adresinden indirin

4. **Capacitor Android Projesi Oluşturun**
   ```bash
   npx cap add android
   npx cap sync
   ```

5. **APK Oluşturun**
   - Android Studio'yu açın: `npx cap open android`
   - Build → Build Bundle(s) / APK(s) → Build APK(s)
   - APK dosyası `android/app/build/outputs/apk/debug/` konumunda

### Yöntem 3: PWA2APK Araçları (Üçüncü Taraf)

Aşağıdaki ücretsiz online araçlardan birini kullanabilirsiniz:

1. **PWABuilder** (Microsoft)
   - https://www.pwabuilder.com/
   - Web sitesi URL'sini girin
   - Android APK seçeneğini işaretleyin
   - İndirin

2. **PWA2Go**
   - https://www.pwa2go.com/
   - Benzer şekilde APK oluşturur

3. **BubbleWrap**
   - Google'ın resmi CLI aracı
   - Terminalden çalışır

## 📋 Özellikler

- ✅ QR Kod Tarama (Kamera ile)
- ✅ Manuel QR Kod Girişi
- ✅ Malzeme Ekleme/Düzenleme/Silme
- ✅ Oda Yönetimi
- ✅ Zimmet Atama
- ✅ Excel Raporları
- ✅ PWA Desteği (Offline çalışabilir)
- ✅ Mobil Uyumlu

## 📊 Excel Rapor Türleri

1. **Tüm Malzemeler** - Tüm kayıtlı malzemeler
2. **Odaya Göre** - Her odadaki malzemeler
3. **Türe Göre** - Malzeme türlerine göre gruplandırma
4. **Garanti Raporu** - Garanti durumu ve bitiş tarihleri

## 🔧 Teknik Gereksinimler

- **QR Kod Kütüphanesi**: html5-qrcode
- **Excel Dışa Aktarma**: SheetJS (xlsx)
- **Tarayıcı Desteği**: Chrome, Edge, Safari, Firefox
- **Kamera İzni**: HTTPS veya localhost gereklidir

## 📁 Dosya Yapısı

```
apk_projem/
├── index.html          # Ana uygulama
├── manifest.json       # PWA manifest dosyası
├── sw.js              # Service Worker (offline)
├── icon-192.svg       # Uygulama ikonu (192x192)
├── icon-512.svg       # Uygulama ikonu (512x512)
├── capacitor.config.json # Capacitor yapılandırması
├── package.json       # Node.js bağımlılıkları
└── README.md          # Bu dosya
```

## 🚀 Hızlı Başlangıç (En Kolay Yöntem)

1. Tüm dosyaları bir klasöre kopyalayın
2. GitHub Pages veya Netlify'a ücretsiz yükleyin
3. Android cihazda Chrome ile açın
4. "Ana ekrana ekle" deyip yükleyin

## 📞 Destek

QR kod tarama için HTTPS gereklidir. Lokal ağda kullanmak için HTTPS sertifikası gerekir.

---

**Not**: Manuel QR kod girişi her durumda çalışır. Kamera çalışmadığında bu yöntemi kullanabilirsiniz.

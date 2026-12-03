# WebAhmet NFC Android App

WebAhmet NFC, telefonun NFC donanımını Host Card Emulation (HCE) ile dijital NFC etiketi gibi kullanır. Fiziksel NFC kartı veya etiketi gerekmez.

## NFC ile açılan dijital kartvizit

NFC üzerinden şu sayfa açılır:

https://webahmett.github.io/Webahmet-site/nfc/

Kartvizitte WebAhmet web sitesi, Instagram, IBAN kopyalama ve telefon arama kategorileri bulunur. IBAN numarası sayfada açık metin olarak gösterilmez; IBAN kategorisine dokunulduğunda panoya kopyalanır.

## NFC'nin çalışma şekli

- NFC paylaşımı yalnızca WebAhmet NFC uygulaması ön planda ve ekrandayken etkinleştirilir.
- Uygulamadan başka ekrana geçildiğinde, uygulama arka plana alındığında veya kapatıldığında HCE yanıt vermez.
- Telefonun NFC özelliği açık, ekran kilidi açık ve cihazın HCE desteği bulunmalıdır.
- Telefonlar arası HCE/Type 4 NDEF uyumluluğu cihazdan cihaza değişebilir. Her telefonun dokundurulduğunda otomatik tarayıcı açacağı garanti edilemez.
- iPhone bu Android uygulamasını çalıştıramaz; dijital kartvizit sayfası bağlantı veya QR ile açılabilir.

## APK oluşturma

GitHub Actions, Android kaynak kodunda değişiklik olduğunda veya Actions sekmesinden manuel başlatıldığında test APK'sı üretir. Test dosyası `WebAhmet-NFC-TEST-APK` adlı artifact içindedir.

Kalıcı imzalı sürüm ve uygulama içinden güncelleme yayımlamak için depoda şu iki GitHub Actions secret tanımlı olmalıdır:

- `WEBAHMET_KEYSTORE_BASE64`
- `WEBAHMET_KEYSTORE_PASSWORD`

Bu anahtarlar tanımlı değilse test APK'sı yine üretilir; imzalı sürüm yayımlama adımı atlanır.

**Önemli:** Android güvenlik nedeniyle APK güncellemesini kullanıcı onayıyla kurar. Aynı kalıcı imza kullanıldığında uygulamayı kaldırmadan mevcut sürümün üzerine kurabilir. Test APK'sı ile imzalı sürüm farklı anahtarlarla imzalanacağından, test sürümünden ilk kalıcı sürüme geçerken bir kez kaldırıp yeniden kurmak gerekebilir.

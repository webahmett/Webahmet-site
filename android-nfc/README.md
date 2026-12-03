# WebAhmet NFC Android App

WebAhmet NFC, telefonun NFC donanımını Host Card Emulation (HCE) ile dijital NFC etiketi gibi kullanır. Fiziksel NFC kartı veya etiketi gerekmez.

## Paylaşılan bilgi

NFC üzerinden şu sayfa açılır:

https://webahmett.github.io/Webahmet-site/nfc/iban.html

Bu sayfada IBAN ve IBAN QR kodu bulunur. Uygulamadaki IBAN kopyalama ve QR sayfasını açma düğmeleri de aynı bilgiyi kullanır.

## NFC'nin çalışma şekli

- NFC paylaşımı yalnızca WebAhmet NFC uygulaması ekrandayken etkinleştirilir.
- Uygulamadan başka ekrana geçildiğinde veya uygulama arka plana alındığında HCE yanıt vermez.
- Telefonun NFC özelliği açık, ekran kilidi açık ve cihazın HCE desteği bulunmalıdır.
- Telefonlar arası HCE/Type 4 NDEF uyumluluğu cihazdan cihaza değişebilir. Her telefonun dokundurulduğunda otomatik tarayıcı açacağı garanti edilemez. QR kod yedek yöntemdir.
- iPhone bu Android uygulamasını çalıştıramaz; QR kodla paylaşım kullanılabilir.

## APK oluşturma

GitHub Actions, Android kaynak kodunda değişiklik olduğunda veya Actions sekmesinden manuel başlatıldığında test APK'sı üretir. Test dosyası `WebAhmet-NFC-TEST-APK` adlı artifact içindedir.

Kalıcı imzalı sürüm ve uygulama içinden güncelleme yayımlamak için depoda şu iki GitHub Actions secret tanımlı olmalıdır:

- `WEBAHMET_KEYSTORE_BASE64`
- `WEBAHMET_KEYSTORE_PASSWORD`

Bu anahtarlar tanımlı değilse test APK'sı yine üretilir; imzalı sürüm yayımlama adımı atlanır.

**Önemli:** Android güvenlik nedeniyle APK güncellemesini kullanıcı onayıyla kurar. Aynı kalıcı imza kullanıldığında uygulamayı kaldırmadan mevcut sürümün üzerine kurabilir. Test APK'sı ile imzalı sürüm farklı anahtarlarla imzalanacağından, test sürümünden ilk kalıcı sürüme geçerken bir kez kaldırıp yeniden kurmak gerekebilir.

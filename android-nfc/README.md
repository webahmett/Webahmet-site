# WebAhmet NFC Android App

This Android app uses Host Card Emulation (HCE) to present a virtual NFC Forum Type 4 NDEF tag containing the WebAhmet digital card URL:

https://webahmett.github.io/Webahmet-site/nfc/

No physical NFC card or sticker is needed for the phone-emulation mode.

## Build and download

GitHub Actions builds a debug APK whenever files under `android-nfc/` change, and also supports manual runs from the Actions tab. After a successful run, download the `WebAhmet-NFC-APK` artifact from that run.

## Compatibility

HCE support depends on the phone and the NFC reader. A second phone may detect the emulated tag only if its NFC stack supports reading the relevant ISO-DEP / Type 4 NDEF data; not every phone will automatically open a browser from another phone. Keep the QR code on the digital card page as the universal fallback.

The app requires NFC hardware, NFC enabled, and an unlocked screen. This APK is for Android phones; iPhones cannot run it.

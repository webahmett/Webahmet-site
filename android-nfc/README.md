# WebAhmet NFC Android App

This Android app emulates a basic NFC Forum Type 4 NDEF tag containing:

https://webahmett.github.io/Webahmet-site/nfc/

## Build
GitHub Actions builds a debug APK whenever files under `android-nfc/` change, and also supports manual runs from the Actions tab. Download the `WebAhmet-NFC-APK` artifact from a successful run.

## Important compatibility note
Host Card Emulation is device- and reader-dependent. A phone acting as an NFC reader may not automatically launch a browser when the other phone is emulating a tag. Keep the QR code on the digital card page as the universal fallback. The app requires NFC hardware and an unlocked screen.

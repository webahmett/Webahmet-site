# WebAhmet yönetim ve müşteri sipariş sistemi

Site: https://webahmett.github.io/Webahmet-site/
Yönetim paneli: https://webahmett.github.io/Webahmet-site/admin.html
Müşteri hesabı: https://webahmett.github.io/Webahmet-site/hesabim.html
Firebase projesi: webahmet-465fb

## Firebase Console kurulumu
1. Firebase Console'da **webahmet-465fb** projesini aç.
2. **Authentication → Get started → Sign-in method → Google → Enable** adımlarını tamamla.
3. Authentication → Settings → Authorized domains bölümünde **webahmett.github.io** alan adının bulunduğunu doğrula.
4. Firestore Database oluştur.
5. Depodaki `firestore.rules` dosyasını Firestore → Rules alanına yapıştırıp **Publish** yap.
6. GitHub deposundaki güncel `firestore.rules` dosyasının tamamını Firebase Console → Firestore Database → Rules alanına yapıştırıp **Publish** yap. **Bu adım, yeni siparişlerin veritabanı düzeyinde yalnızca “Yeni” durumuyla açılmasını güvenceye almak için zorunludur. Site adı, sipariş açıklamasında saklandığından eski kurallarla da kayıt edilebilir.**
7. Yönetici erişimi yalnızca doğrulanmış `webahmett@gmail.com` Google hesabına verilir. Yönetici paneline bu hesapla giriş yap.

## Kullanım
- Misafir sipariş akışı korunmuştur.
- Mağaza formunda Google ile giriş yapan müşterinin siparişi kendi Firebase UID'sine bağlanır.
- Müşteri `hesabim.html` sayfasında yalnızca kendi hesabına bağlı siparişleri gerçek zamanlı takip eder.
- Misafir siparişleri hesap ekranında görünmez; yönetici panelinde görünür.
- Yeni siparişler varsayılan olarak **Yeni / Onay bekliyor** durumunda açılır.
- Yönetici **Siparişi Onayla** düğmesine basmadan sipariş Hazırlanıyor veya başka bir yapım aşamasına geçirilemez.
- Proje oluşturma formunda yalnızca onaylanmış siparişler seçilebilir; onaysız sipariş için proje kaydı oluşturulamaz.
- Sipariş listesinde müşterinin yazdığı site adı ve URL kısa adı gösterilir.
- Sipariş aşaması ve ödeme bilgisi yalnızca yönetici tarafından değiştirilebilir.
- Siparişler `orders`, müşteri kartları `customers`, web projeleri `projects` koleksiyonlarında tutulur.

## Güvenlik
- Firebase web config tarayıcıda kullanıldığı için gizli anahtar değildir; API anahtarına HTTP referrer kısıtlaması ekle.
- Admin yetkisi e-posta yerine Firebase Authentication UID'siyle sınırlandırılır.
- GitHub'daki kuralları Firebase Console'da ayrıca **Publish** etmelisin.
- Firebase Spark planı ücretsiz kota sınırlarına tabidir.
- Bu sistem sipariş kaydı ve takibi sağlar; ödeme tahsilatı yapmaz.

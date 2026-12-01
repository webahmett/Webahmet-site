# WebAhmet Yönetim Merkezi — Kurulum

Panel adresi: https://webahmett.github.io/Webahmet-site/admin.html

## 1. Firebase projesi
1. https://console.firebase.google.com/ adresini kendi Google hesabınla aç.
2. Proje oluştur: WebAhmet-Yonetim. Analytics zorunlu değil.
3. Authentication > Get started > Sign-in method bölümünde Google sağlayıcısını etkinleştir.
4. Authentication > Settings > Authorized domains bölümünde webahmett.github.io alan adını ekle (listede yoksa).

## 2. Web uygulaması
1. Project settings > General > Your apps > Web (</>) seç.
2. Uygulama adı WebAhmet Admin olsun; Firebase Hosting kurmana gerek yok.
3. Gösterilen web firebaseConfig bilgilerini admin.html, index.html ve site-access.js dosyalarındaki firebaseConfig örneklerinin yerine yaz: apiKey, authDomain, projectId, appId. Üç dosyada da aynı Firebase projesi kullanılmalı.
4. Dosyayı kaydet. Google şifresi veya servis hesabı özel anahtarı bu dosyaya yazılmaz.

## 3. Firestore ve erişim güvenliği
1. Firestore Database > Create database ile veritabanını oluştur.
2. İlk kurulumda test modunu seçme; Rules sekmesine git.
3. Depodaki firestore.rules dosyasının içeriğini Rules alanına yapıştır.
4. admin.html sayfasına dönüp kendi Google hesabınla giriş yap. Panelde e-posta yanında UID görünür.
5. firestore.rules içindeki ADMIN_UID_BURAYA metnini kendi UID değerinle değiştirip Firebase Console > Firestore > Rules alanında Publish yap.
6. Çıkış yapıp tekrar giriş yap. Sipariş kaydetme ve listeleme işlemlerini dene.

## 4. Web sitesinden sipariş alma\n- Mağaza sayfasında müşteri paket seçip adını, telefonunu ve proje isteğini gönderir. Sipariş Firestore'daki orders koleksiyonuna kaydedilir.\n- Firestore kuralları herkese yalnızca doğrulanan alanlarla yeni sipariş oluşturma izni verir; müşteri siparişleri okuyamaz veya değiştiremez. Siparişleri yalnızca yönetici görebilir.\n- Siparişler, yönetim panelindeki Siparişler bölümünde görünür. Müşteri listesi siparişlerden otomatik oluşturulur.\n- Ödeme, web sitesi tesliminden sonra havale/EFT ile alınır. Havale geldiğinde panelde ödeme durumunu 'Ödendi' yap.\n- Proje kaydı oluşturulunca site erişim kaydı da otomatik oluşturulur. Müşteri sitesine erişim kodu eklenmesi için SITE-ERISIM-KODU.md dosyasını kullan.\n\n## 5. Güvenlik ve kullanım
- Müşterilerin Google hesabı gerekmez; yalnızca yönetici kendi hesabıyla giriş yapar.
- Siparişleri okuma ve yönetme yetkisi yalnızca kurallarda tanımlanan yönetici UID'sindedir. Ziyaretçiler yalnızca doğrulanan yeni sipariş kaydı oluşturabilir.
- Gerçek müşteri verilerini gerekli olduğu kadar kaydet; şifre veya kart bilgisi kaydetme.
- Bu dosyadaki kurallar Firebase Console'a ayrıca yayınlanmalıdır; GitHub'daki kopya tek başına güvenliği etkinleştirmez.
- Ücretsiz Firebase Spark planıyla başlamak mümkündür; kota ve hizmet koşullarını Firebase Console'da kontrol et.

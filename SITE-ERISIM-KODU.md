# WebAhmet müşteri sitesi erişim kontrolü

Her müşteri projesi için yönetim panelinde bir proje kaydı oluştur. Proje satırındaki **Erişim ID** değerini kopyala.

Müşterinin web sitesinde, kapanış etiketi olan `</body>` satırından hemen önce aşağıdaki kodu ekle. `SITE_ID_BURAYA` yerine panelde görünen Erişim ID değerini yaz:

```html
<script type="module" src="https://webahmett.github.io/Webahmet-site/site-access.js" data-site-id="SITE_ID_BURAYA"></script>
```

Ayrıca `site-access.js` dosyasındaki Firebase yapılandırmasını, `index.html` ve `admin.html` dosyalarında kullanılan aynı Firebase web yapılandırmasıyla doldur.

## Yönetim

- Yönetim panelinde Projeler bölümünden durumu **Askıya alındı** yaparsan ilgili erişim kaydı `active: false` olur ve bu kodu kullanan müşteri sitesi erişim ekranı gösterir.
- Durumu tekrar **Yayında** yaptığında erişim yeniden açılır.
- Bu kontrol her müşteri sitesine kod eklendiğinde çalışır. Kod eklenmemiş siteleri etkileyemez.
- Bu yöntem web sayfasında erişim ekranı gösterir; müşterinin kaynak kodu ve hosting hesabı kendisindeyse kodu kaldırabilir. Hosting hesabı üzerinde gerçek ve zorunlu kapatma için sitelerin WebAhmet'in kontrolündeki bir hosting altyapısında yayınlanması gerekir.

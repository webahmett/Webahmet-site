// WebAhmet client-site access check.
// Add this script to each customer website and replace SITE_ID_BURAYA with its project access ID.
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-app.js";
import { getFirestore, doc, getDoc } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-firestore.js";

const tag = document.querySelector("script[data-site-id]");
const siteId = tag?.dataset.siteId;
const firebaseConfig = {
  apiKey: "AIzaSyCI4Y_v_300fCpMYhabfQ-2e1AcCr_ljKU",
  authDomain: "webahmet-465fb.firebaseapp.com",
  projectId: "webahmet-465fb",
  storageBucket: "webahmet-465fb.firebasestorage.app",
  messagingSenderId: "772384418121",
  appId: "1:772384418121:web:025ae22744d54ff26c9298",
  measurementId: "G-87XQE8WLQ8"
};

if (siteId && !Object.values(firebaseConfig).some(v => String(v).includes("BURAYA"))) {
  document.documentElement.style.visibility = "hidden";
  try {
    const app = initializeApp(firebaseConfig, "WebAhmetAccess-" + siteId);
    const db = getFirestore(app);
    const snapshot = await getDoc(doc(db, "siteAccess", siteId));
    if (snapshot.exists() && snapshot.data().active === false) {
      document.documentElement.style.visibility = "visible";
      document.body.innerHTML = `
        <main style="min-height:100vh;display:grid;place-items:center;padding:24px;background:#08101f;color:#fff;font-family:Arial,sans-serif;text-align:center">
          <section style="max-width:520px;padding:36px;border:1px solid #304969;border-radius:20px;background:#101d33">
            <div style="font-size:42px;margin-bottom:14px">🔒</div>
            <h1 style="margin:0 0 12px">Siteye erişim geçici olarak durduruldu</h1>
            <p style="color:#b8c9df;line-height:1.6">Bu web sitesinin erişimi geçici olarak askıya alınmıştır. Bilgi almak için site sahibiyle iletişime geçin.</p>
          </section>
        </main>`;
    } else {
      document.documentElement.style.visibility = "visible";
    }
  } catch (error) {
    console.warn("WebAhmet site erişim kontrolü yapılamadı:", error);
    document.documentElement.style.visibility = "visible";
  }
}

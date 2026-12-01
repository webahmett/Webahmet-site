// WebAhmet client-site access check.
// Add this script to each customer website and replace SITE_ID_BURAYA with its project access ID.
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-app.js";
import { getFirestore, doc, getDoc } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-firestore.js";

const tag = document.querySelector("script[data-site-id]");
const siteId = tag?.dataset.siteId;
const firebaseConfig = {
  apiKey: "BURAYA_API_KEY",
  authDomain: "BURAYA_PROJECT_ID.firebaseapp.com",
  projectId: "BURAYA_PROJECT_ID",
  appId: "BURAYA_APP_ID"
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

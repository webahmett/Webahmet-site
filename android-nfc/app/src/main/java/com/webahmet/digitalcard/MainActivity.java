package com.webahmet.digitalcard;

import android.app.Activity;
import android.app.DownloadManager;
import android.app.AlertDialog;
import android.content.BroadcastReceiver;
import android.content.ClipData;
import android.content.ClipboardManager;
import android.content.Context;
import android.content.Intent;
import android.content.IntentFilter;
import android.content.pm.PackageManager;
import android.graphics.Color;
import android.graphics.Typeface;
import android.net.Uri;
import android.nfc.NfcAdapter;
import android.os.Build;
import android.os.Bundle;
import android.os.Environment;
import android.provider.Settings;
import android.view.Gravity;
import android.widget.LinearLayout;
import android.widget.TextView;
import android.widget.Toast;

import androidx.core.content.FileProvider;

import org.json.JSONObject;

import java.io.File;
import java.io.ByteArrayOutputStream;
import java.io.InputStream;
import java.net.HttpURLConnection;
import java.net.URL;

public class MainActivity extends Activity {
    private static final String IBAN = "TR90 0001 5001 5800 7391 9380 30";
    private static final String CARD_URL = "https://webahmett.github.io/Webahmet-site/nfc/";
    private static final String RELEASE_API = "https://api.github.com/repos/webahmett/Webahmet-site/releases/latest";
    private TextView status;
    private long downloadId = -1;

    private final BroadcastReceiver downloadReceiver = new BroadcastReceiver() {
        @Override public void onReceive(Context context, Intent intent) {
            if (DownloadManager.ACTION_DOWNLOAD_COMPLETE.equals(intent.getAction())) {
                long id = intent.getLongExtra(DownloadManager.EXTRA_DOWNLOAD_ID, -1);
                if (id == downloadId) installDownloadedUpdate();
            }
        }
    };

    private TextView makeText(String value, int size, int color, boolean bold) {
        TextView view = new TextView(this);
        view.setText(value);
        view.setTextColor(color);
        view.setTextSize(size);
        view.setGravity(Gravity.CENTER);
        if (bold) view.setTypeface(Typeface.DEFAULT, Typeface.BOLD);
        return view;
    }

    private void addAction(LinearLayout root, String title, Runnable action, int color) {
        TextView button = makeText(title, 15, Color.WHITE, true);
        button.setPadding(24, 17, 24, 17);
        button.setBackgroundColor(color);
        button.setOnClickListener(v -> action.run());
        LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(-1, -2);
        lp.topMargin = 12;
        root.addView(button, lp);
    }

    @Override protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        getWindow().setStatusBarColor(Color.rgb(8, 15, 35));
        getWindow().setNavigationBarColor(Color.rgb(8, 15, 35));
        LinearLayout root = new LinearLayout(this);
        root.setOrientation(LinearLayout.VERTICAL);
        root.setGravity(Gravity.CENTER);
        root.setPadding(28, 36, 28, 36);
        root.setBackgroundColor(Color.rgb(8, 15, 35));
        root.addView(makeText("WebAhmet NFC", 29, Color.WHITE, true));
        status = makeText("", 15, Color.rgb(215, 225, 245), false);
        status.setPadding(0, 22, 0, 22);
        root.addView(status);
        addAction(root, "NFC ayarlarını aç", () -> {
            try { startActivity(new Intent(Settings.ACTION_NFC_SETTINGS)); }
            catch (Exception e) { Toast.makeText(this, "NFC ayarları açılamadı.", Toast.LENGTH_SHORT).show(); }
        }, Color.rgb(45, 65, 95));
        addAction(root, "IBAN'ı kopyala", () -> {
            ClipboardManager cb = (ClipboardManager) getSystemService(Context.CLIPBOARD_SERVICE);
            cb.setPrimaryClip(ClipData.newPlainText("IBAN", IBAN));
            Toast.makeText(this, "IBAN kopyalandı", Toast.LENGTH_SHORT).show();
        }, Color.rgb(25, 105, 220));
        addAction(root, "Dijital kartviziti aç", () -> startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse(CARD_URL))), Color.rgb(30, 75, 130));
        addAction(root, "Güncellemeleri kontrol et", () -> checkForUpdate(true), Color.rgb(20, 135, 105));
        TextView note = makeText("NFC paylaşımı yalnızca bu uygulama ekrandayken etkin olur. Uygulamadan çıkınca veya başka ekrana geçince devre dışı kalır. NFC açık ve ekran kilidi açık olmalıdır.", 12, Color.rgb(160, 175, 200), false);
        note.setPadding(0, 24, 0, 0);
        root.addView(note);
        setContentView(root);

        IntentFilter filter = new IntentFilter(DownloadManager.ACTION_DOWNLOAD_COMPLETE);
        if (Build.VERSION.SDK_INT >= 33) registerReceiver(downloadReceiver, filter, Context.RECEIVER_NOT_EXPORTED);
        else registerReceiver(downloadReceiver, filter);
        updateNfcStatus();
        checkForUpdate(false);
    }

    private void updateNfcStatus() {
        NfcAdapter adapter = NfcAdapter.getDefaultAdapter(this);
        if (adapter == null) status.setText("Bu telefonda NFC donanımı bulunamadı.");
        else if (!getPackageManager().hasSystemFeature(PackageManager.FEATURE_NFC_HOST_CARD_EMULATION))
            status.setText("Bu telefonda telefon-kart emülasyonu (HCE) desteklenmiyor.");
        else if (!adapter.isEnabled()) status.setText("NFC kapalı. Aşağıdaki düğmeyle ayarlara git.");
        else status.setText("NFC HAZIR · Yalnızca bu uygulama ekrandayken etkin");
    }

    private void checkForUpdate(boolean manual) {
        new Thread(() -> {
            HttpURLConnection c = null;
            try {
                c = (HttpURLConnection) new URL(RELEASE_API).openConnection();
                c.setConnectTimeout(10000);
                c.setReadTimeout(10000);
                c.setRequestProperty("Accept", "application/vnd.github+json");
                c.setRequestProperty("User-Agent", "WebAhmet-NFC-Updater");
                InputStream input = c.getInputStream();
                ByteArrayOutputStream buffer = new ByteArrayOutputStream();
                byte[] chunk = new byte[4096];
                int count;
                while ((count = input.read(chunk)) != -1) buffer.write(chunk, 0, count);
                JSONObject release = new JSONObject(new String(buffer.toByteArray(), "UTF-8"));
                String tag = release.optString("tag_name", "");
                int latest = Integer.parseInt(tag.substring(tag.lastIndexOf('.') + 1));
                if (latest > BuildConfig.APP_VERSION_CODE) {
                    String apk = null;
                    org.json.JSONArray assets = release.optJSONArray("assets");
                    if (assets != null) for (int i = 0; i < assets.length(); i++) {
                        JSONObject a = assets.getJSONObject(i);
                        if ("WebAhmet-NFC.apk".equals(a.optString("name"))) apk = a.optString("browser_download_url");
                    }
                    if (apk == null) throw new Exception("Güncelleme dosyası bulunamadı.");
                    final String url = apk;
                    runOnUiThread(() -> new AlertDialog.Builder(this)
                        .setTitle("Yeni sürüm hazır")
                        .setMessage("WebAhmet NFC için yeni bir sürüm bulundu. Şimdi indirip güncellemek ister misin?")
                        .setNegativeButton("Daha sonra", null)
                        .setPositiveButton("Güncelle", (d, w) -> downloadUpdate(url))
                        .show());
                } else if (manual) runOnUiThread(() -> Toast.makeText(this, "Uygulama güncel.", Toast.LENGTH_SHORT).show());
            } catch (Exception e) {
                if (manual) runOnUiThread(() -> Toast.makeText(this, "Güncelleme kontrol edilemedi. İnternet bağlantını kontrol et.", Toast.LENGTH_LONG).show());
            } finally { if (c != null) c.disconnect(); }
        }).start();
    }

    private void downloadUpdate(String url) {
        if (Build.VERSION.SDK_INT >= 26 && !getPackageManager().canRequestPackageInstalls()) {
            Intent settings = new Intent(Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES, Uri.parse("package:" + getPackageName()));
            startActivity(settings);
            Toast.makeText(this, "WebAhmet NFC için APK yükleme iznini açıp tekrar güncelleme kontrolü yap.", Toast.LENGTH_LONG).show();
            return;
        }
        DownloadManager dm = (DownloadManager) getSystemService(DOWNLOAD_SERVICE);
        DownloadManager.Request request = new DownloadManager.Request(Uri.parse(url));
        request.setTitle("WebAhmet NFC güncellemesi");
        request.setDescription("Yeni sürüm indiriliyor");
        request.setNotificationVisibility(DownloadManager.Request.VISIBILITY_VISIBLE_NOTIFY_COMPLETED);
        request.setDestinationInExternalFilesDir(this, Environment.DIRECTORY_DOWNLOADS, "WebAhmet-NFC-update.apk");
        downloadId = dm.enqueue(request);
        Toast.makeText(this, "Güncelleme indiriliyor…", Toast.LENGTH_SHORT).show();
    }

    private void installDownloadedUpdate() {
        try {
            File apk = new File(getExternalFilesDir(Environment.DIRECTORY_DOWNLOADS), "WebAhmet-NFC-update.apk");
            Uri uri = FileProvider.getUriForFile(this, "com.webahmet.digitalcard.fileprovider", apk);
            Intent install = new Intent(Intent.ACTION_VIEW);
            install.setDataAndType(uri, "application/vnd.android.package-archive");
            install.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION | Intent.FLAG_ACTIVITY_NEW_TASK);
            startActivity(install);
        } catch (Exception e) {
            Toast.makeText(this, "Kurulum başlatılamadı: " + e.getMessage(), Toast.LENGTH_LONG).show();
        }
    }

    @Override protected void onResume() {
        super.onResume();
        getSharedPreferences("nfc_state", MODE_PRIVATE).edit().putBoolean("app_foreground", true).commit();
        if (status != null) updateNfcStatus();
    }

    @Override protected void onPause() {
        // Başka ekrana geçildiği anda HCE yanıtını kapat.
        getSharedPreferences("nfc_state", MODE_PRIVATE).edit().putBoolean("app_foreground", false).commit();
        super.onPause();
    }

    @Override protected void onStop() {
        getSharedPreferences("nfc_state", MODE_PRIVATE).edit().putBoolean("app_foreground", false).commit();
        super.onStop();
    }

    @Override protected void onDestroy() {
        getSharedPreferences("nfc_state", MODE_PRIVATE).edit().putBoolean("app_foreground", false).commit();
        try { unregisterReceiver(downloadReceiver); } catch (Exception ignored) {}
        super.onDestroy();
    }
}

package com.webahmet.digitalcard;

import android.app.Activity;
import android.nfc.NfcAdapter;
import android.os.Bundle;
import android.view.Gravity;
import android.widget.LinearLayout;
import android.widget.TextView;
import android.graphics.Typeface;
import android.graphics.Color;
import android.content.Intent;
import android.net.Uri;

public class MainActivity extends Activity {
    private static final String CARD_URL = "https://webahmett.github.io/Webahmet-site/nfc/";

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        getWindow().setStatusBarColor(Color.rgb(8, 15, 35));
        getWindow().setNavigationBarColor(Color.rgb(8, 15, 35));

        LinearLayout root = new LinearLayout(this);
        root.setOrientation(LinearLayout.VERTICAL);
        root.setGravity(Gravity.CENTER);
        root.setPadding(28, 36, 28, 36);
        root.setBackgroundColor(Color.rgb(8, 15, 35));

        TextView title = new TextView(this);
        title.setText("WebAhmet NFC");
        title.setTextColor(Color.WHITE);
        title.setTextSize(30);
        title.setTypeface(Typeface.DEFAULT, Typeface.BOLD);
        title.setGravity(Gravity.CENTER);

        TextView status = new TextView(this);
        NfcAdapter adapter = NfcAdapter.getDefaultAdapter(this);
        String message;
        if (adapter == null) {
            message = "Bu telefonda NFC donanımı bulunamadı.";
        } else if (!adapter.isEnabled()) {
            message = "NFC kapalı. Telefon ayarlarından NFC'yi aç.";
        } else {
            message = "NFC açık. Telefonunun ekran kilidini aç ve müşterinin telefonunu arka yüzüne yaklaştır. Uyumlu cihazlarda dijital kartvizit okunabilir.";
        }
        status.setText(message);
        status.setTextColor(Color.rgb(215, 225, 245));
        status.setTextSize(17);
        status.setGravity(Gravity.CENTER);
        status.setPadding(0, 24, 0, 24);

        TextView url = new TextView(this);
        url.setText(CARD_URL);
        url.setTextColor(Color.rgb(100, 190, 255));
        url.setTextSize(14);
        url.setGravity(Gravity.CENTER);
        url.setPadding(0, 8, 0, 24);

        TextView open = new TextView(this);
        open.setText("Dijital kartviziti aç");
        open.setTextColor(Color.WHITE);
        open.setTextSize(16);
        open.setGravity(Gravity.CENTER);
        open.setPadding(24, 16, 24, 16);
        open.setBackgroundColor(Color.rgb(25, 105, 220));
        open.setOnClickListener(v -> startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse(CARD_URL))));

        TextView note = new TextView(this);
        note.setText("Not: NFC ile telefon-to-telefon bağlantısı her marka ve modelde desteklenmeyebilir. QR kod, herkes için çalışan yedek yöntemdir.");
        note.setTextColor(Color.rgb(160, 175, 200));
        note.setTextSize(13);
        note.setGravity(Gravity.CENTER);
        note.setPadding(0, 28, 0, 0);

        root.addView(title);
        root.addView(status);
        root.addView(url);
        root.addView(open);
        root.addView(note);
        setContentView(root);
    }
}

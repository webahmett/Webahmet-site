package com.webahmet.digitalcard;

import android.app.Activity;
import android.nfc.NfcAdapter;
import android.os.Bundle;
import android.view.Gravity;
import android.widget.LinearLayout;
import android.widget.TextView;
import android.content.ClipData;
import android.content.ClipboardManager;
import android.content.Context;
import android.graphics.Typeface;
import android.graphics.Color;
import android.content.Intent;
import android.net.Uri;

public class MainActivity extends Activity {
    private static final String IBAN = "TR90 0001 5001 5800 7391 9380 30";
    private static final String CARD_URL = "https://webahmett.github.io/Webahmet-site/nfc/iban.html";
    private TextView status;

    private TextView makeText(String value, int size, int color, boolean bold) {
        TextView view = new TextView(this);
        view.setText(value);
        view.setTextColor(color);
        view.setTextSize(size);
        view.setGravity(Gravity.CENTER);
        if (bold) view.setTypeface(Typeface.DEFAULT, Typeface.BOLD);
        return view;
    }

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

        root.addView(makeText("WebAhmet NFC", 29, Color.WHITE, true));

        status = makeText("", 16, Color.rgb(215, 225, 245), false);
        status.setPadding(0, 22, 0, 22);
        root.addView(status);

        TextView label = makeText("PAYLAŞILACAK TEK BİLGİ", 12, Color.rgb(140, 165, 205), true);
        label.setPadding(0, 18, 0, 10);
        root.addView(label);

        TextView iban = makeText(IBAN, 19, Color.rgb(100, 210, 255), true);
        iban.setPadding(0, 12, 0, 18);
        root.addView(iban);

        TextView copy = makeText("IBAN'ı kopyala", 16, Color.WHITE, true);
        copy.setPadding(24, 16, 24, 16);
        copy.setBackgroundColor(Color.rgb(25, 105, 220));
        copy.setOnClickListener(v -> {
            ClipboardManager clipboard = (ClipboardManager) getSystemService(Context.CLIPBOARD_SERVICE);
            clipboard.setPrimaryClip(ClipData.newPlainText("IBAN", IBAN));
            copy.setText("Kopyalandı");
        });
        root.addView(copy);

        TextView open = makeText("IBAN QR kodunu aç", 14, Color.rgb(100, 190, 255), true);
        open.setPadding(0, 24, 0, 8);
        open.setOnClickListener(v -> startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse(CARD_URL))));
        root.addView(open);

        TextView note = makeText("NFC paylaşımı yalnızca bu uygulama ekrandayken etkin olur. Uygulamadan çıkınca veya başka uygulamaya geçince kapanır. NFC açık ve ekran kilidi açık olmalıdır.", 12, Color.rgb(160, 175, 200), false);
        note.setPadding(0, 24, 0, 0);
        root.addView(note);

        setContentView(root);
        updateNfcStatus();
    }

    private void updateNfcStatus() {
        NfcAdapter adapter = NfcAdapter.getDefaultAdapter(this);
        if (adapter == null) {
            status.setText("Bu telefonda NFC donanımı bulunamadı.");
        } else if (!adapter.isEnabled()) {
            status.setText("NFC kapalı. Telefon ayarlarından NFC'yi aç.");
        } else {
            status.setText("NFC PAYLAŞIMI AÇIK · Uygulama ekrandayken etkin");
        }
    }

    @Override
    protected void onResume() {
        super.onResume();
        getSharedPreferences("nfc_state", MODE_PRIVATE).edit().putBoolean("app_foreground", true).commit();
        if (status != null) updateNfcStatus();
    }

    @Override
    protected void onPause() {
        getSharedPreferences("nfc_state", MODE_PRIVATE).edit().putBoolean("app_foreground", false).commit();
        super.onPause();
    }
}

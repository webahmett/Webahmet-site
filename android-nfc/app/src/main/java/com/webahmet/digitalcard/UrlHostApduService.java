package com.webahmet.digitalcard;

import android.nfc.cardemulation.HostApduService;
import android.os.Bundle;
import java.io.ByteArrayOutputStream;
import java.nio.charset.StandardCharsets;
import java.util.Arrays;

public class UrlHostApduService extends HostApduService {
    private static final byte[] SELECT_NDEF_APP = hex("D2760000850101");
    private static final byte[] CC_FILE_ID = hex("E103");
    private static final byte[] NDEF_FILE_ID = hex("E104");
    private static final byte[] CC_FILE = hex("000F20003B00340406E10400FF00FF");
    // Okutan telefon doğrudan tüm kategori kartını açar.
    private static final String URL = "https://webahmett.github.io/Webahmet-site/nfc/";
    private byte[] selectedFile = null;
    private byte[] ndefFile;

    @Override
    public void onCreate() {
        super.onCreate();
        try {
            byte[] urlBytes = URL.getBytes(StandardCharsets.UTF_8);
            byte[] payload = new byte[urlBytes.length + 1];
            payload[0] = 0x00;
            System.arraycopy(urlBytes, 0, payload, 1, urlBytes.length);
            ByteArrayOutputStream record = new ByteArrayOutputStream();
            record.write(0xD1);
            record.write(0x01);
            record.write(payload.length);
            record.write(0x55);
            record.write(payload);
            byte[] ndef = record.toByteArray();
            ndefFile = new byte[ndef.length + 2];
            ndefFile[0] = (byte) ((ndef.length >> 8) & 0xFF);
            ndefFile[1] = (byte) (ndef.length & 0xFF);
            System.arraycopy(ndef, 0, ndefFile, 2, ndef.length);
        } catch (Exception ignored) {
            ndefFile = new byte[] {0, 0};
        }
    }

    @Override
    public byte[] processCommandApdu(byte[] commandApdu, Bundle extras) {
        // Uygulama ön planda değilse HCE hiçbir içerik paylaşmaz.
        if (!getSharedPreferences("nfc_state", MODE_PRIVATE).getBoolean("app_foreground", false)) {
            selectedFile = null;
            return sw(0x6985);
        }
        if (commandApdu == null || commandApdu.length < 4) return sw(0x6700);
        int ins = commandApdu[1] & 0xFF;

        if (ins == 0xA4) {
            if (commandApdu.length >= 5 && (commandApdu[2] & 0xFF) == 0x04) {
                int lc = commandApdu[4] & 0xFF;
                if (commandApdu.length >= 5 + lc) {
                    byte[] data = Arrays.copyOfRange(commandApdu, 5, 5 + lc);
                    if (Arrays.equals(data, SELECT_NDEF_APP)) {
                        selectedFile = null;
                        return sw(0x9000);
                    }
                }
            }
            if (commandApdu.length >= 7 && (commandApdu[2] & 0xFF) == 0x00
                    && (commandApdu[3] & 0xFF) == 0x0C) {
                byte[] fileId = Arrays.copyOfRange(commandApdu, 5, 7);
                if (Arrays.equals(fileId, CC_FILE_ID) || Arrays.equals(fileId, NDEF_FILE_ID)) {
                    selectedFile = fileId;
                    return sw(0x9000);
                }
            }
            return sw(0x6A82);
        }

        if (ins == 0xB0) {
            if (selectedFile == null || commandApdu.length < 5) return sw(0x6986);
            byte[] source = Arrays.equals(selectedFile, CC_FILE_ID) ? CC_FILE : ndefFile;
            int offset = ((commandApdu[2] & 0xFF) << 8) | (commandApdu[3] & 0xFF);
            int le = commandApdu[4] & 0xFF;
            if (le == 0) le = 256;
            if (offset >= source.length) return sw(0x6282);
            int count = Math.min(le, source.length - offset);
            byte[] response = new byte[count + 2];
            System.arraycopy(source, offset, response, 0, count);
            response[count] = (byte) 0x90;
            response[count + 1] = 0x00;
            return response;
        }
        return sw(0x6D00);
    }

    @Override
    public void onDeactivated(int reason) {
        selectedFile = null;
    }

    private static byte[] sw(int status) {
        return new byte[] { (byte) ((status >> 8) & 0xFF), (byte) (status & 0xFF) };
    }

    private static byte[] hex(String value) {
        byte[] result = new byte[value.length() / 2];
        for (int i = 0; i < result.length; i++) {
            result[i] = (byte) Integer.parseInt(value.substring(i * 2, i * 2 + 2), 16);
        }
        return result;
    }
}

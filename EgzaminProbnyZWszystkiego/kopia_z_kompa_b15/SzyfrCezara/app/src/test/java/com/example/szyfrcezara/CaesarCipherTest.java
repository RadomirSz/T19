package com.example.szyfrcezara;

import static org.junit.Assert.*;

import org.junit.Test;

public class CaesarCipherTest {

    @Test
    public void encryptTestDuzelitery() {
        assertEquals("DEF", CaesarCipher.encrypt("ABC",3));
    }

    @Test
    public void encryptTestzawijaniealfabetu() {
        assertEquals("abc", CaesarCipher.encrypt("xyz",3));
    }
    @Test
    public void encryptTestAlamakota() {
        assertEquals("Bmb nb lpub, 2026!", CaesarCipher.encrypt("Ala ma kota, 2026!",1));
    }

    @Test
    public void encryptTestPolskiebezzmian() {
        assertEquals("Łóeź", CaesarCipher.encrypt("Łódź",1));
    }
    @Test
    public void encryptTestNormalizacjsaPrzesuniecia() {
        assertEquals("def", CaesarCipher.encrypt("abc",29));
        assertEquals("zab", CaesarCipher.encrypt("abc",-1));
    }
    @Test
    public void decryptTest() {
        assertEquals("Egzamin INF.04", CaesarCipher.decrypt(CaesarCipher.encrypt("Egzamin INF.04",7),7));
    }
}
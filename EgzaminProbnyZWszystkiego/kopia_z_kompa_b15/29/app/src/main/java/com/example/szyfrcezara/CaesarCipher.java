package com.example.szyfrcezara;


public class CaesarCipher
{
    public static String encrypt(String text, int shift){
        if (text == null) {
            return "";
        }
        String encrypted = "";
        shift = ((shift%26)+26)%26;
        for (int i = 0; i < text.length(); i++) {
            encrypted += shiftLetter(text.charAt(i), shift);
        }
        return encrypted;
    }
    public static String decrypt(String text, int shift){
        return encrypt(text, -shift);
    }

    private static char shiftLetter(char character, int shift){
        String maleLitery = "abcdefghijklmnopqrstuvwxyz";
        String duzeLitery = maleLitery.toUpperCase();
        char newChar;
        if(Character.isUpperCase(character) && duzeLitery.indexOf(character) != -1){
            int index = duzeLitery.indexOf(character);
            index += shift;
            index = index % 26;
            return duzeLitery.charAt(index);
        }
        else if (Character.isLowerCase(character)  && maleLitery.indexOf(character) != -1){
            int index = maleLitery.indexOf(character);
            index += shift;
            index = index % 26;
            return maleLitery.charAt(index);
        }
        else return character;
    }
}

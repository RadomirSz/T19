package com.example.mobilna;

import android.graphics.Color;
import android.graphics.Typeface;
import android.os.Bundle;
import android.view.View;
import android.widget.CheckBox;
import android.widget.CompoundButton;
import android.widget.RadioButton;
import android.widget.RadioGroup;
import android.widget.Switch;
import android.widget.TextView;
import android.widget.Toast;
import android.widget.Toolbar;

import androidx.activity.EdgeToEdge;
import androidx.annotation.NonNull;
import androidx.appcompat.app.AppCompatActivity;
import androidx.core.graphics.Insets;
import androidx.core.view.ViewCompat;
import androidx.core.view.WindowInsetsCompat;

import java.time.Duration;

public class MainActivity extends AppCompatActivity {

    Toolbar tb;
    TextView tv;
    Switch sw1, sw2, sw3;
    RadioButton rb1,rb2,rb3;
    RadioGroup rg;
    CheckBox chb1,chb3;
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        EdgeToEdge.enable(this);
        setContentView(R.layout.activity_main);
        ViewCompat.setOnApplyWindowInsetsListener(findViewById(R.id.main), (v, insets) -> {
            Insets systemBars = insets.getInsets(WindowInsetsCompat.Type.systemBars());
            v.setPadding(systemBars.left, systemBars.top, systemBars.right, systemBars.bottom);
            return insets;
        });
        sw1 = findViewById(R.id.czerwony);
        sw2 = findViewById(R.id.zielony);
        sw3 = findViewById(R.id.niebieski);
        tv = findViewById(R.id.tv);
        rg = findViewById(R.id.rg);
        rb1 = findViewById(R.id.mala);
        rb2 = findViewById(R.id.srednia);
        rb3 = findViewById(R.id.duza);

        chb1 = findViewById(R.id.pogrubienie);
        chb3 = findViewById(R.id.kursywa);



        sw1.setOnClickListener(new View.OnClickListener() {
            @Override
            public void onClick(View v) {
                tv.setText("Cześć");
                tv.setTextColor(getColor(R.color.red));
                if(sw1.isChecked()){
                    wylaczSwitche(1);
                }
                else {
                    tv.setTextColor(Color.BLACK);
                }
            }
        });
        sw2.setOnClickListener(new View.OnClickListener() {
            @Override
            public void onClick(View v) {
                tv.setText("Cześć");
                tv.setTextColor(getColor(R.color.green));
                if(sw2.isChecked()){
                    wylaczSwitche(2);
                }
                else {
                    tv.setTextColor(Color.BLACK);
                }
            }
        });
        sw3.setOnClickListener(new View.OnClickListener() {
            @Override
            public void onClick(View v) {
                tv.setText("Cześć");
                tv.setTextColor(getColor(R.color.blue));
                if(sw3.isChecked()){
                    wylaczSwitche(3);
                }
                else {
                    tv.setTextColor(Color.BLACK);
                }
            }
        });


        rb1.setOnClickListener(new View.OnClickListener() {
            @Override
            public void onClick(View v) {
                tv.setText("Cześć");
                tv.setTextSize(12);
            }
        });
        rb2.setOnClickListener(new View.OnClickListener() {
            @Override
            public void onClick(View v) {
                tv.setText("Cześć");
                tv.setTextSize(18);
            }
        });
        rb3.setOnClickListener(new View.OnClickListener() {
            @Override
            public void onClick(View v) {
                tv.setText("Cześć");
                tv.setTextSize(24);
            }
        });

        chb1.setOnClickListener(new View.OnClickListener() {
            @Override
            public void onClick(View v) {
                if(chb1.isChecked()){
                    tv.setTypeface(Typeface.defaultFromStyle(Typeface.BOLD));
                }
                else{
                    Boolean italic = tv.getTypeface().isItalic();
                    tv.setTypeface(Typeface.defaultFromStyle(Typeface.NORMAL));
                    if(italic) tv.setTypeface(Typeface.defaultFromStyle(Typeface.ITALIC));
                }
            }
        });

        chb3.setOnClickListener(new View.OnClickListener() {
            @Override
            public void onClick(View v) {
                if(chb1.isChecked()){
                   tv.setTypeface(Typeface.defaultFromStyle(Typeface.BOLD));
                }
                else{
                    Boolean bold = tv.getTypeface().isBold();
                    tv.setTypeface(Typeface.defaultFromStyle(Typeface.NORMAL));
                    if(bold) tv.setTypeface(Typeface.defaultFromStyle(Typeface.BOLD));
                }
            }
        });
    }

    public void wylaczSwitche(int a){
        if(a!= 1){ sw1.setChecked(false);}
        if(a!=2){ sw2.setChecked(false);}
        if(a!=3) {sw3.setChecked(false);}
    }
}
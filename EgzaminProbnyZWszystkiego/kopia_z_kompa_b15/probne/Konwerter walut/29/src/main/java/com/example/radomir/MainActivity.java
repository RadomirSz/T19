package com.example.radomir;

import android.os.Bundle;
import android.view.View;
import android.widget.Button;
import android.widget.EditText;
import android.widget.Spinner;
import android.widget.TextView;
import android.widget.Toast;

import androidx.activity.EdgeToEdge;
import androidx.annotation.MainThread;
import androidx.appcompat.app.AppCompatActivity;
import androidx.core.graphics.Insets;
import androidx.core.view.ViewCompat;
import androidx.core.view.WindowInsetsCompat;

public class MainActivity extends AppCompatActivity {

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
        EditText et = findViewById(R.id.kwotapln);
        Spinner spinner = findViewById(R.id.spinner);
        Button btn = findViewById(R.id.btn);
        TextView tv = findViewById(R.id.tv);

        btn.setOnClickListener(new View.OnClickListener() {
            @Override
            public void onClick(View v) {
                try {
                    Double kwota = Double.parseDouble(et.getText().toString());

                    if(spinner.getSelectedItemId() == 0){ // eur
                        kwota = kwota * 4;
                    }
                    if(spinner.getSelectedItemId() == 1){ // usd
                        kwota *= 3;
                    }
                    if(spinner.getSelectedItemId() == 2){ // gbp
                        kwota *= 5;
                    }

                    Toast.makeText(MainActivity.this,""+Math.round(kwota*100)/100D, Toast.LENGTH_SHORT).show();
                } catch (Exception e) {
                    Toast.makeText(MainActivity.this,"Niepoprawna kwota.", Toast.LENGTH_SHORT).show();
                }
            }
        });
    }
}
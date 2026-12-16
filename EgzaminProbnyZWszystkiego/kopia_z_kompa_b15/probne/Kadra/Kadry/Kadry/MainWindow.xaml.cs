
using System;
using System.Collections.Generic;
using System.Globalization;
using System.IO;
using System.Windows;
using System.Windows.Media.Imaging;

namespace Kadry
{
    public partial class MainWindow : Window
    {
        private List<Pracownik> pracownicy;
        private int indeks = 0;

        public MainWindow()
        {
            InitializeComponent();
            WczytajDane();
            PokazPracownika();
        }

        /*
         * Nazwa       : WczytajDane
         * Opis        : Wczytuje dane pracowników
         * Parametry   : brak
         * Zwraca      : void
         * Autor       : [numer z dziennika]
         */
        private void WczytajDane()
        {
            pracownicy = new List<Pracownik>();

            pracownicy.Add(new Pracownik
            {
                Nazwisko = "Nowak",
                Imie = "Zofia",
                Stanowisko = "Programistka",
                RokZatrudnienia = 2015,
                Pensja = 9200,
                Zdjecie = "nowak.png"
            });

            pracownicy.Add(new Pracownik
            {
                Nazwisko = "Kowalski",
                Imie = "Piotr",
                Stanowisko = "Serwisant",
                RokZatrudnienia = 2020,
                Pensja = 6800,
                Zdjecie = "kowalski_p.png"
            });

            pracownicy.Add(new Pracownik
            {
                Nazwisko = "Wiśniewska",
                Imie = "Ewa",
                Stanowisko = "Testerka",
                RokZatrudnienia = 2021,
                Pensja = 6500,
                Zdjecie = "wisniewska.png"
            });

            pracownicy.Add(new Pracownik
            {
                Nazwisko = "Kowalski",
                Imie = "Adam",
                Stanowisko = "Administrator",
                RokZatrudnienia = 2019,
                Pensja = 7800,
                Zdjecie = "kowalski_a.png"
            });

            pracownicy.Add(new Pracownik
            {
                Nazwisko = "Dąbrowski",
                Imie = "Marek",
                Stanowisko = "Kierownik",
                RokZatrudnienia = 2010,
                Pensja = 11500,
                Zdjecie = "dabrowski.png"
            });
        }

        /*
         * Nazwa       : PokazPracownika
         * Opis        : Wyświetla dane aktualnego pracownika
         * Parametry   : brak
         * Zwraca      : void
         * Autor       : [numer z dziennika]
         */
        private void PokazPracownika()
        {
            Pracownik p = pracownicy[indeks];

            tbNazwisko.Text = p.Nazwisko;
            tbImie.Text = p.Imie;
            tbStanowisko.Text = p.Stanowisko;

            int staz = DateTime.Now.Year - p.RokZatrudnienia;
            tbStaz.Text = staz.ToString();

            tbPensja.Text = p.Pensja.ToString(
                "0.00",
                new CultureInfo("pl-PL")
            ) + " zł";

            string sciezka = Path.Combine(
                AppDomain.CurrentDomain.BaseDirectory,
                "zdjecia",
                p.Zdjecie
            );

            imgZdjecie.Source = new BitmapImage(
                new Uri(sciezka, UriKind.Absolute)
            );

            tbLicznik.Text = (indeks + 1) + " / " + pracownicy.Count;

            btnFirst.IsEnabled = indeks > 0;
            btnPrev.IsEnabled = indeks > 0;
            btnNext.IsEnabled = indeks < pracownicy.Count - 1;
            btnLast.IsEnabled = indeks < pracownicy.Count - 1;
        }

        private void First_Click(object sender, RoutedEventArgs e)
        {
            indeks = 0;
            PokazPracownika();
        }

        private void Prev_Click(object sender, RoutedEventArgs e)
        {
            if (indeks > 0)
            {
                indeks--;
                PokazPracownika();
            }
        }

        private void Next_Click(object sender, RoutedEventArgs e)
        {
            if (indeks < pracownicy.Count - 1)
            {
                indeks++;
                PokazPracownika();
            }
        }

        private void Last_Click(object sender, RoutedEventArgs e)
        {
            indeks = pracownicy.Count - 1;
            PokazPracownika();
        }

        /*
         * Nazwa       : PrzejdzDo
         * Opis        : Sprawdza numer i przechodzi do pracownika
         * Parametry   : brak
         * Zwraca      : void
         * Autor       : [numer z dziennika]
         */
        private void PrzejdzDo()
        {
            string tekst = txtNumer.Text.Trim();

            if (tekst == "")
            {
                MessageBox.Show("Podaj numer pracownika!");
                return;
            }

            int numer;

            if (!int.TryParse(tekst, out numer))
            {
                MessageBox.Show("Numer musi być liczbą całkowitą!");
                return;
            }

            if (numer < 1 || numer > pracownicy.Count)
            {
                MessageBox.Show(
                    "Podaj numer od 1 do " + pracownicy.Count + "!"
                );
                return;
            }

            indeks = numer - 1;
            PokazPracownika();
            txtNumer.Clear();
        }

        private void btnPrzejdz_Click(object sender, RoutedEventArgs e)
        {
            PrzejdzDo();
        }
    }
}

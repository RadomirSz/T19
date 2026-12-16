using System.Text;
using System.Text.RegularExpressions;
using System.Windows;
using System.Windows.Controls;
using System.Windows.Data;
using System.Windows.Documents;
using System.Windows.Input;
using System.Windows.Media;
using System.Windows.Media.Imaging;
using System.Windows.Navigation;
using System.Windows.Shapes;

namespace _16_12
{
    /// <summary>
    /// Interaction logic for MainWindow.xaml
    /// </summary>
    public partial class MainWindow : Window
    {
        public MainWindow()
        {
            InitializeComponent();
        }
        private float rabat = 1;
        private int cenaProcesora = 0;
        private int cenaKartaGraficzna = 0;

        private int cenaMonitor = 0;
        private int cenaKlawiatura = 0;
        private int cenaMysz = 0;

        private void Slider_ValueChanged(object sender, RoutedPropertyChangedEventArgs<double> e)
        {
            if (iloscRAM != null)
            {
                iloscRAM.Content = $"{sliderGB.Value} GB";
            }
        }

        private void RadioButton_Checked(object sender, RoutedEventArgs e)
        {
            if(obraz != null)
                obraz.Source = new BitmapImage(new Uri("grafika/zintegrowana.png", UriKind.Relative));
            cenaKartaGraficzna = 0;
        }
        private void RadioButton_Checked_1(object sender, RoutedEventArgs e)
        {
            if (obraz != null)
                obraz.Source = new BitmapImage(new Uri("grafika/rtx4060.png", UriKind.Relative));
            cenaKartaGraficzna = 1400;
        }
        private void RadioButton_Checked_2(object sender, RoutedEventArgs e)
        {
            if (obraz != null)
                obraz.Source = new BitmapImage(new Uri("grafika/rx7800.png", UriKind.Relative));
            cenaKartaGraficzna = 2300;
        }

        private void TextBox_LostFocus(object sender, RoutedEventArgs e)
        {
            string kod = KodRabatowy.Text;
            if (kod == "")
            {
                KodRabatowy.Background = Brushes.White;
                rabat = 1;
                return;
            }

            bool czyPoprawny = true;

            if (kod.Length != 6) czyPoprawny = false;
            else if (!char.IsUpper(kod[0]) || !char.IsUpper(kod[1])) czyPoprawny = false;
            else
            {
                for (int i = 2; i < 6; i++)
                {
                    if (!char.IsDigit(kod[i]))
                    {
                        czyPoprawny = false;
                        break;
                    }
                }
            }

            if (czyPoprawny)
            {
                KodRabatowy.Background = Brushes.LightGreen;
                rabat = 0.9f;
            }
            else
            {
                KodRabatowy.Background = Brushes.LightPink;
                rabat = 1;
            }
        }


        private void Button_Click(object sender, RoutedEventArgs e)
        {
            if(cenaProcesora == 0)
            {
                MessageBox.Show("Wybierz procesor");
            }
            float cena = obliczCene();

            wynik.Content = $"Cena: {Math.Round(cena,2)}zł";

        }
        private float obliczCene()
        {
            float cena = cenaProcesora + Convert.ToInt32(sliderGB.Value) * 25 + cenaKartaGraficzna + cenaMonitor + cenaKlawiatura + cenaMysz; 

            return cena * rabat;
        }

        private void procesor_SelectionChanged(object sender, SelectionChangedEventArgs e)
        {
            switch (procesor.SelectedIndex) { 
                case -1:
                    cenaProcesora = 0;
                    break;
                case 0:
                    cenaProcesora = 450;
                    break;
                case 1:
                    cenaProcesora = 850;
                    break;
                case 2:
                    cenaProcesora = 750;
                    break;
                case 3:
                    cenaProcesora = 1300;
                    break;
            }
        }

        private void CheckBox_Checked(object sender, RoutedEventArgs e)
        {
            if (Monitor.IsChecked == true) cenaMonitor = 600;
            else cenaMonitor = 0;
        }

        private void CheckBox_Checked_1(object sender, RoutedEventArgs e)
        {
            if (Klawiatura.IsChecked == true) cenaKlawiatura = 150;
            else cenaKlawiatura = 0;
        }

        private void CheckBox_Checked_2(object sender, RoutedEventArgs e)
        {
            if (Mysz.IsChecked == true) cenaMysz = 90;
            else cenaMysz = 0;
        }
    }
}
namespace Konsolowa
{
    class Program
    {
        static void Main(string[] args)
        {
            List<Ksiazka> listaKsiazek = new List<Ksiazka>();

            listaKsiazek.Add(new Ksiazka("Pan Tadeusz", "Adam Mickiewicz", 1834));
            listaKsiazek.Add(new Ksiazka("Lalka", "Bolesław Prus", 1890));
            listaKsiazek.Add(new Ksiazka("Dziady", "Adam Mickiewicz", 1823));
            listaKsiazek.Add(new Ksiazka("Pan Tadeusz", "Adam Mickiewicz", 1834));
            listaKsiazek.Add(new Ksiazka("W pustyni i w puszczy", "Henryk Sienkiewicz", 1911));
            listaKsiazek.Add(new Ksiazka("Lalka", "Bolesław Prus", 1890));
            listaKsiazek.Add(new Ksiazka("Quo Vadis", "Henryk Sienkiewicz", 1896));
            listaKsiazek.Add(new Ksiazka("Pan Tadeusz", "Adam Mickiewicz", 1834));

            WypiszKsiazki(listaKsiazek);
            Console.WriteLine("===");
            ZnajdzDuplikaty(listaKsiazek);
            Console.WriteLine("===");
            var listaBezDuplikatow = UsunDuplikaty(listaKsiazek);
            WypiszKsiazki(listaBezDuplikatow);
        }

        public static void ZnajdzDuplikaty(List<Ksiazka> lista)
        {
            Dictionary<string,string> dict = new Dictionary<string,string>();
            for (int i = 0; i < lista.Count - 1; i++)
            {
                for (int j = i + 1; j < lista.Count; j++)
                {
                    if (lista[i].Autor.ToLower() == lista[j].Autor.ToLower() && lista[i].Tytul.ToLower() == lista[j].Tytul.ToLower())
                    {
                        dict[lista[i].Autor] = lista[j].Tytul;
                    }
                }
            }
            foreach (var item in dict)
            {
                int liczba = 0;

                foreach (var ksiazka in lista)
                {
                    if (ksiazka.Tytul == item.Value && ksiazka.Autor == item.Key)
                    {
                        liczba++;
                    }
                }
                Console.WriteLine($"{item.Value} - {item.Key}: {liczba} razy");
            }
        }
        public static List<Ksiazka> UsunDuplikaty(List<Ksiazka> lista)
        {
            List<Ksiazka> bezDuplikatow = new List<Ksiazka>();

            for (int i = 0; i < lista.Count; i++)
            {
                bool istnieje = false;

                for (int j = 0; j < bezDuplikatow.Count; j++)
                {
                    if (lista[i].Autor.ToLower() == bezDuplikatow[j].Autor.ToLower() &&
                        lista[i].Tytul.ToLower() == bezDuplikatow[j].Tytul.ToLower())
                    {
                        istnieje = true;
                        break;
                    }
                }

                if (!istnieje)
                {
                    bezDuplikatow.Add(lista[i]);
                }
            }

            return bezDuplikatow;
        }

        public static void WypiszKsiazki(List<Ksiazka> lista)
        {
            foreach (var item in lista)
            {
                Console.WriteLine(item.Opis());
            }
        }
    }


    public class Ksiazka
    {
        private string _tytul;
        private string _autor;
        private int _rokWydania;

        public string Tytul
        {
            get { return _tytul; }
            set { _tytul = value; }
        }

        public string Autor
        {
            get { return _autor; }
            set { _autor = value; }
        }

        public int RokWydania
        {
            get { return _rokWydania; }
            set { _rokWydania = value; }
        }

        public Ksiazka(string tytul, string autor, int rokWydania)
        {
            this._tytul = tytul;
            this._autor = autor;
            this._rokWydania = rokWydania;
        }

        public string Opis()
        {
            return $"{_tytul} - {_autor} ({_rokWydania})";
        }
    }
}
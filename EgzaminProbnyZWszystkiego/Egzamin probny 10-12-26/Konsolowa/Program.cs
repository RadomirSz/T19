namespace Konsolowa
{
    internal class Program
    {
        static void Main(string[] args)
        {
            List<Prostokat> prostokaty = new List<Prostokat>();
            Random r = new Random();

            int sumaPol = 0;
            int sumaObwodow = 0;
            int maxPole = -1;
            int maxIndex = 0;

            for (int i = 1; i <= 10; i++)
            {
                int temp = -1;
                int x1 = r.Next(0, 101);
                int x2 = r.Next(0, 101);
                if (x1>x2)
                {
                    temp = x1;
                    x1 = x2;
                    x2 = temp;
                }
                int y1 = r.Next(0, 101);
                int y2 = r.Next(0, 101);
                if (y1>y2)
                {
                    temp = y1;
                    y1 = y2;
                    y2 = temp;
                }
                Prostokat p = new Prostokat(x1, y1, x2, y2);
                prostokaty.Add(p);

                Console.WriteLine($"Prostokąt {i}: {p.wypisz()}");

                sumaPol += p.obliczPole();
                sumaObwodow += p.obliczObwod();

                if(maxPole < p.obliczPole())
                {
                    maxPole = p.obliczPole();
                    maxIndex = i;
                }
            }
            Console.WriteLine("===== WYNIKI =====");
            Console.WriteLine("Suma pól: " + sumaPol);
            Console.WriteLine("Suma obwodów: " + sumaObwodow);
            Console.WriteLine($"Największe pole: {maxPole} (prostokąt {maxIndex})");

        }
    }
    public class Prostokat
    {
        private int x1;
        private int y1;

        private int x2;
        private int y2;

        public Prostokat(int x1, int y1, int x2, int y2)
        {
            this.x1 = x1;
            this.y1 = y1;
            this.x2 = x2;
            this.y2 = y2;
        }

        public int obliczPole()
        {
            int a = Math.Abs(this.x1 - this.x2);
            int b = Math.Abs(this.y1 - this.y2);
            return a*b;
        }

        public int obliczObwod()
        {
            int a = Math.Abs(this.x1 - this.x2);
            int b = Math.Abs(this.y1 - this.y2);
            return 2*a + 2*b;
        }

        public string wypisz()
        {
            int pole = obliczPole();
            int obwod = obliczObwod();

            return $"({this.x1},{this.y1}) - ({this.x2},{this.y2}), pole={pole}, obwód={obwod}";
        }
    }
}

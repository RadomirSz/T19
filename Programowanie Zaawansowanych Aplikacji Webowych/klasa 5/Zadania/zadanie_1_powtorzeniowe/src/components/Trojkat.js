import { useState } from 'react';

const ilustracje = {
  'trójkąt prostokątny': '/trojkaty/prostokatny.png',
  'trójkąt równoboczny': '/trojkaty/rownoboczny.png',
  'trójkąt równoramienny': '/trojkaty/rownoramienny.png',
};

function Trojkat() {
  const [boki, setBoki] = useState({ a: '', b: '', c: '' });
  const [wynik, setWynik] = useState(null);
  const ilustracja = wynik ? ilustracje[wynik.rodzaj] : ilustracje['trójkąt równoramienny'];

  function oblicz(event) {
    event.preventDefault();
    const { a, b, c } = Object.fromEntries(
      Object.entries(boki).map(([bok, wartosc]) => [bok, Number(wartosc)])
    );
    const poprawne = [a, b, c].every((bok) => Number.isFinite(bok) && bok > 0)
      && a + b > c && a + c > b && b + c > a;

    if (!poprawne) {
      setWynik({ rodzaj: 'brak trójkąta', pole: 'nie ma trójkąta', obwod: 'nie ma trójkąta' });
      return;
    }

    const bokiPosortowane = [a, b, c].sort((x, y) => x - y);
    const [najkrotszy, srodkowy, najdluzszy] = bokiPosortowane;
    let rodzaj = 'inny trójkąt';

    if (najkrotszy ** 2 + srodkowy ** 2 === najdluzszy ** 2) {
      rodzaj = 'trójkąt prostokątny';
    } else if (a === b && b === c) {
      rodzaj = 'trójkąt równoboczny';
    } else if (a === b || a === c || b === c) {
      rodzaj = 'trójkąt równoramienny';
    }

    const polobwod = (a + b + c) / 2;
    const pole = Math.sqrt(polobwod * (polobwod - a) * (polobwod - b) * (polobwod - c));
    setWynik({
      rodzaj,
      pole: Number(pole.toFixed(2)),
      obwod: Number((a + b + c).toFixed(2)),
    });
  }

  return (
    <section className="card" aria-labelledby="trojkat-title">
      <div className="card-heading">
        <div>
          <p className="eyebrow">Geometria</p>
          <h2 id="trojkat-title">Trójkąt</h2>
        </div>
      </div>
      <div className="triangle-illustration">
        {ilustracja ? (
          <img src={ilustracja} alt={wynik?.rodzaj ?? 'Przykładowy trójkąt równoramienny'} />
        ) : (
          <p>Brak ilustracji dla tego rodzaju trójkąta.</p>
        )}
      </div>
      <form onSubmit={oblicz}>
        <div className="field-grid">
          {['a', 'b', 'c'].map((bok) => (
            <label className="field" key={bok}>
              <span>{bok}:</span>
              <input
                type="number"
                step="any"
                value={boki[bok]}
                onChange={(event) => setBoki({ ...boki, [bok]: event.target.value })}
              />
            </label>
          ))}
        </div>
        <button className="button button-primary full-button" type="submit">Licz</button>
      </form>
      <div className="results">
        <label className="field">
          <span>Rodzaj trójkąta</span>
          <input value={wynik?.rodzaj ?? ''} readOnly placeholder="Wynik pojawi się tutaj" />
        </label>
        <div className="result-grid">
          <label className="field">
            <span>Pole trójkąta</span>
            <input value={wynik?.pole ?? ''} readOnly placeholder="—" />
          </label>
          <label className="field">
            <span>Obwód trójkąta</span>
            <input value={wynik?.obwod ?? ''} readOnly placeholder="—" />
          </label>
        </div>
      </div>
    </section>
  );
}

export default Trojkat;

import { useState } from 'react';

function Trojkat() {
  const [boki, setBoki] = useState({ a: '', b: '', c: '' });
  const [wynik, setWynik] = useState(null);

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
    const rowne = (x, y) => Math.abs(x - y) <= Number.EPSILON * 10 * Math.max(x, y);
    let rodzaj = 'inny trójkąt';

    if (rowne(najkrotszy ** 2 + srodkowy ** 2, najdluzszy ** 2)) {
      rodzaj = 'trójkąt prostokątny';
    } else if (rowne(a, b) && rowne(b, c)) {
      rodzaj = 'trójkąt równoboczny';
    } else if (rowne(a, b) || rowne(a, c) || rowne(b, c)) {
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
      <p className="section-description">Podaj długości boków, aby sprawdzić rodzaj i wymiary trójkąta.</p>
      <div className="triangle-illustration">
        <svg viewBox="0 0 260 155" role="img" aria-label="Ilustracja trójkąta z bokami a, b i c">
          <path d="M37 132 112 22l111 110Z" fill="none" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" />
          <text x="69" y="77">a</text>
          <text x="169" y="76">b</text>
          <text x="125" y="151">c</text>
          <circle cx="37" cy="132" r="4" fill="currentColor" />
          <circle cx="112" cy="22" r="4" fill="currentColor" />
          <circle cx="223" cy="132" r="4" fill="currentColor" />
        </svg>
      </div>
      <form onSubmit={oblicz}>
        <div className="field-grid">
          {['a', 'b', 'c'].map((bok) => (
            <label className="field" key={bok}>
              <span>{bok}:</span>
              <input
                type="number"
                min="0"
                step="any"
                value={boki[bok]}
                onChange={(event) => setBoki({ ...boki, [bok]: event.target.value })}
                required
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

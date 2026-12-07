import { useState } from 'react';

function Ciag() {
  const [poczatek, setPoczatek] = useState('');
  const [koniec, setKoniec] = useState('');
  const [krok, setKrok] = useState('');
  const [ciag, setCiag] = useState([]);
  const [blad, setBlad] = useState('');

  function policzCiag(event) {
    event.preventDefault();

    const start = Number(poczatek);
    const stop = Number(koniec);
    const przyrost = Number(krok);

    if (
      poczatek === '' ||
      koniec === '' ||
      krok === '' ||
      !Number.isFinite(start) ||
      !Number.isFinite(stop) ||
      !Number.isFinite(przyrost) ||
      przyrost === 0
    ) {
      setBlad('Podaj poprawne liczby, a krok musi być różny od zera.');
      setCiag([]);
      return;
    }

    if ((stop - start) * przyrost < 0) {
      setBlad('Krok nie prowadzi od początku do końca ciągu.');
      setCiag([]);
      return;
    }

    const liczbaElementow = Math.floor((stop - start) / przyrost + 1e-10) + 1;
    if (liczbaElementow > 500) {
      setBlad('Ciąg może zawierać maksymalnie 500 elementów.');
      setCiag([]);
      return;
    }

    setCiag(
      Array.from({ length: liczbaElementow }, (_, index) =>
        Number((start + index * przyrost).toPrecision(3)),
      ),
    );
    setBlad('');
  }

  return (
    <section className="card" aria-labelledby="ciag-title">
      <h2 id="ciag-title">Ciąg</h2>
      <form onSubmit={policzCiag}>
        <div className="field-grid">
          <label>
            Początek
            <input
              type="number"
              step="any"
              value={poczatek}
              onChange={(event) => setPoczatek(event.target.value)}
            />
          </label>
          <label>
            Koniec
            <input
              type="number"
              step="any"
              value={koniec}
              onChange={(event) => setKoniec(event.target.value)}
            />
          </label>
          <label>
            Krok
            <input
              type="number"
              step="any"
              value={krok}
              onChange={(event) => setKrok(event.target.value)}
            />
          </label>
        </div>
        <button type="submit">Licz</button>
      </form>
      {blad && <p className="message error" role="alert">{blad}</p>}
      {ciag.length > 0 && (
        <p className="result" aria-live="polite">
          {ciag.join(', ')}
        </p>
      )}
    </section>
  );
}

export default Ciag;

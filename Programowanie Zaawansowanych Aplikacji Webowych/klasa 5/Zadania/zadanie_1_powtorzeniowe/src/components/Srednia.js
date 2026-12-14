import { useState } from 'react';

function Srednia() {
  const [zakres, setZakres] = useState({ poczatek: '', koniec: '', krok: '' });
  const [ciag, setCiag] = useState([]);
  const [srednia, setSrednia] = useState(null);
  const [blad, setBlad] = useState('');

  function wypelnijTabele(event) {
    event.preventDefault();
    const poczatek = Number(zakres.poczatek);
    const koniec = Number(zakres.koniec);
    const krok = Number(zakres.krok);

    if (![poczatek, koniec, krok].every(Number.isFinite) || krok <= 0 || poczatek > koniec) {
      setBlad('Podaj poprawny zakres i dodatni krok.');
      setCiag([]);
      setSrednia(null);
      return;
    }

    const iloraz = (koniec - poczatek) / krok;
    const liczbaElementow = Math.floor(iloraz + Number.EPSILON * Math.max(1, Math.abs(iloraz)) * 4) + 1;
    if (!Number.isSafeInteger(liczbaElementow) || liczbaElementow > 10000) {
      setBlad('Ciąg może zawierać maksymalnie 10 000 elementów.');
      setCiag([]);
      setSrednia(null);
      return;
    }

    const noweElementy = Array.from({ length: liczbaElementow }, (_, index) => poczatek + index * krok);
    setCiag(noweElementy);
    setSrednia(null);
    setBlad('');
  }

  function obliczSrednia() {
    if (ciag.length === 0) {
      setBlad('Najpierw wypełnij tabelę poprawnymi danymi.');
      return;
    }
    setSrednia(ciag.reduce((suma, element) => suma + element, 0) / ciag.length);
    setBlad('');
  }

  return (
    <section className="card" aria-labelledby="srednia-title">
      <div className="card-heading">
        <div>
          <p className="eyebrow">Ciągi liczbowe</p>
          <h2 id="srednia-title">Średnia</h2>
        </div>
      </div>
      <p className="section-description">Utwórz ciąg arytmetyczny i oblicz średnią jego elementów.</p>
      <form onSubmit={wypelnijTabele}>
        <div className="field-grid">
          <label className="field">
            <span>Wartość początkowa</span>
            <input type="number" step="any" value={zakres.poczatek} onChange={(event) => setZakres({ ...zakres, poczatek: event.target.value })} required />
          </label>
          <label className="field">
            <span>Wartość końcowa</span>
            <input type="number" step="any" value={zakres.koniec} onChange={(event) => setZakres({ ...zakres, koniec: event.target.value })} required />
          </label>
          <label className="field">
            <span>Krok</span>
            <input type="number" min="0" step="any" value={zakres.krok} onChange={(event) => setZakres({ ...zakres, krok: event.target.value })} required />
          </label>
        </div>
        <button className="button button-primary full-button" type="submit">Wypełnij tabelę</button>
      </form>
      <div className="sequence-panel">
        <h3>Elementy ciągu</h3>
        {ciag.length === 0 ? (
          <p className="empty-state">Ciąg pusty</p>
        ) : (
          <ol className="sequence-list">
            {ciag.map((element, index) => <li key={index}>{element}</li>)}
          </ol>
        )}
      </div>
      <button className="button button-secondary full-button" type="button" onClick={obliczSrednia}>Oblicz średnią</button>
      <p className="average-result" aria-live="polite">
        <span>Średnia</span>
        <strong>{srednia === null ? 'Jeszcze nie policzona' : Number(srednia.toFixed(4))}</strong>
      </p>
      {blad && <p className="error-message" role="alert">{blad}</p>}
    </section>
  );
}

export default Srednia;

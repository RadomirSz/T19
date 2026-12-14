import { useState } from 'react';

function Licznik() {
  const [liczba, setLiczba] = useState(0);

  return (
    <section className="card" aria-labelledby="licznik-title">
      <div className="card-heading">
        <h2>Licznik</h2>
      </div>
      <p>{liczba}</p>
      <div className="button-row">
        <button className="button button-primary" type="button" onClick={() => setLiczba((wartosc) => wartosc + 3)}>
          Zwiększ <span aria-hidden="true">+3</span>
        </button>
        <button className="button button-secondary" type="button" onClick={() => setLiczba((wartosc) => wartosc - 5)}>
          Zmniejsz <span aria-hidden="true">−5</span>
        </button>
      </div>
      <label className="field">
        <span>Wartość licznika</span>
        <input type="number" value={liczba} readOnly aria-label="Wartość licznika w polu tekstowym" />
      </label>
    </section>
  );
}

export default Licznik;

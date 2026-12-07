import { useState } from 'react';

function Euler() {
  const [ilosc, setIlosc] = useState('');
  const [elementy, setElementy] = useState([]);
  const [iloczyn, setIloczyn] = useState(null);
  const [blad, setBlad] = useState('');

  function wypelnijTabele(event) {
    event.preventDefault();
    const liczba = Number(ilosc);

    if (!Number.isInteger(liczba) || liczba < 1 || liczba > 500) {
      setBlad('Podaj liczbę całkowitą od 1 do 500.');
      return;
    }

    setElementy(
      Array.from({ length: liczba }, (_, index) => {
        const n = window.BigInt(index + 1);
        return n * n - n + window.BigInt(41);
      }),
    );
    setIloczyn(null);
    setBlad('');
  }

  function obliczIloczyn() {
    if (elementy.length === 0) {
      setBlad('Najpierw wypełnij tabelę elementami ciągu.');
      return;
    }

    setIloczyn(
      elementy
        .reduce((wynik, element) => wynik * element, window.BigInt(1))
        .toString(),
    );
    setBlad('');
  }

  return (
    <section className="card" aria-labelledby="euler-title">
      <h2 id="euler-title">Euler</h2>
      <form onSubmit={wypelnijTabele}>
        <label className="single-field">
          Ilość elementów
          <input
            type="number"
            min="1"
            max="500"
            step="1"
            value={ilosc}
            onChange={(event) => setIlosc(event.target.value)}
          />
        </label>
        <button type="submit">Wypełnij tabelę</button>
      </form>
      {blad && <p className="message error" role="alert">{blad}</p>}
      <div className="euler-output" aria-live="polite">
        <h3>Elementy ciągu</h3>
        {elementy.length === 0 ? (
          <p>Ciąg pusty</p>
        ) : (
          <ol>
            {elementy.map((element, index) => (
              <li key={index}>{element.toString()}</li>
            ))}
          </ol>
        )}
      </div>
      <div className="product-output">
        <h3>Iloczyn</h3>
        <p>{iloczyn === null ? 'Jeszcze nie policzony' : iloczyn}</p>
        <button type="button" onClick={obliczIloczyn}>Oblicz iloczyn</button>
      </div>
    </section>
  );
}

export default Euler;

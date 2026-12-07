import { useState } from 'react';

function Trojkat() {
  const [katy, setKaty] = useState(['', '', '']);
  const [rodzaj, setRodzaj] = useState('');
  const [obrazTrojkata, setObrazTrojkata] = useState('');
  const [blad, setBlad] = useState('');

  function sprawdzTrojkat(event) {
    event.preventDefault();
    const wartosci = katy.map(Number);

    if (
      katy.some((kat) => kat === '') ||
      wartosci.some((kat) => !Number.isFinite(kat) || kat <= 0 || kat >= 180) ||
      wartosci[0] + wartosci[1] + wartosci[2] !== 180
    ) {
      setRodzaj('Brak trójkąta');
      setObrazTrojkata('');
      setBlad('Kąty trójkąta muszą być dodatnie, mniejsze niż 180° i sumować się do 180°.');
      return;
    }

    const najwiekszyKat = Math.max(...wartosci);
    if (najwiekszyKat === 90) {
      setRodzaj('Trójkąt prostokątny');
      setObrazTrojkata('prostokatny.png');
    } else if (najwiekszyKat < 90) {
      setRodzaj('Trójkąt ostrokątny');
      setObrazTrojkata('ostrokatny.png');
    } else {
      setRodzaj('Trójkąt rozwartokątny');
      setObrazTrojkata('rozwartokatny.png');
    }
    setBlad('');
  }

  return (
    <section className="card" aria-labelledby="trojkat-title">
      <h2 id="trojkat-title">Test trójkąta</h2>
      {obrazTrojkata && (
        <img
          className="triangle-drawing"
          src={`/trojkaty/${obrazTrojkata}`}
          alt={rodzaj}
        />
      )}
      <form onSubmit={sprawdzTrojkat}>
        <div className="field-grid">
          {katy.map((kat, index) => (
            <label key={index}>
              Kąt nr.{index}:
              <input
                type="number"
                min="0"
                max="180"
                step="any"
                value={kat}
                onChange={(event) => {
                  const noweKaty = [...katy];
                  noweKaty[index] = event.target.value;
                  setKaty(noweKaty);
                }}
              />
            </label>
          ))}
          <label>
            Rodzaj trójkąta
            <input type="text" value={rodzaj} readOnly />
          </label>
        </div>
        <button type="submit">Sprawdź</button>
      </form>
      {blad && <p className="message error" role="alert">{blad}</p>}
    </section>
  );
}

export default Trojkat;

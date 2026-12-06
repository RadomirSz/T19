import './App.css';
import Licznik from './Licznik';
import Trojkat from './Trojkat';
import Srednia from './Srednia';

function App() {
  return (
    <main className="app-shell">
      <header className="page-header">
        <h1>Małe zadania,<br /><span>wielkie liczby.</span></h1>
        <p className="intro">Trzy interaktywne komponenty do ćwiczenia stanu, formularzy i obliczeń.</p>
      </header>
      <div className="cards-grid">
        <Licznik />
        <Trojkat />
        <Srednia />
      </div>
      <footer className="page-footer">Interaktywne ćwiczenia · React</footer>
    </main>
  );
}

export default App;

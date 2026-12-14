import './App.css';
import Licznik from './components/Licznik';
import Trojkat from './components/Trojkat';
import Srednia from './components/Srednia';

function App() {
  return (
    <main className="app-shell">
      <div className="cards-grid">
        <Licznik />
        <Trojkat />
        <Srednia />
      </div>
    </main>
  );
}

export default App;

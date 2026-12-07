import Ciag from './components/Ciag';
import Euler from './components/Euler';
import Trojkat from './components/Trojkat';
import './App.css';

function App() {
  return (
    <main className="App">
      <header className="page-header">
        <h1>Ciągi i geometria</h1>
      </header>
      <div className="components">
        <Ciag />
        <Trojkat />
        <Euler />
      </div>
    </main>
  );
}

export default App;

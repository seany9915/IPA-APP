import React, { useState } from 'react';
import Keyboard from './components/Keyboard';
import Button from './components/Button';
import './App.css';

function App() {
  const [activeSet, setActiveSet] = useState('english');

  return (
    <div className="App">
      <header className="App-header">
        <h1>IPA Keyboard</h1>
        <div className="toggle-buttons">
          <Button label="IPA" onClick={() => setActiveSet('ipa')} />
          <Button label="EXTIPA" onClick={() => setActiveSet('extipa')} />
          <Button label="English IPA" onClick={() => setActiveSet('english')} />
        </div>
      </header>
      <main>
        <Keyboard activeSet={activeSet} />
      </main>
    </div>
  );
}

export default App;

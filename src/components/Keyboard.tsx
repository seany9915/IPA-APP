import React, { useState } from 'react';
import Button from './Button';
import { ipaSymbols } from '../data/ipa';
import { extipaSymbols } from '../data/extipa';
import { englishIpaSymbols } from '../data/english';

const Keyboard: React.FC = () => {
  const [activeSymbols, setActiveSymbols] = useState<string[]>(ipaSymbols);
  const [output, setOutput] = useState<string>('');

  const handleSymbolClick = (symbol: string) => {
    setOutput(output + symbol);
  };

  return (
    <div>
      <div>
        <Button label="IPA" onClick={() => setActiveSymbols(ipaSymbols)} />
        <Button label="EXTIPA" onClick={() => setActiveSymbols(extipaSymbols)} />
        <Button label="English IPA" onClick={() => setActiveSymbols(englishIpaSymbols)} />
      </div>
      <div>
        <textarea value={output} readOnly />
      </div>
      <div>
        {activeSymbols.map((symbol) => (
          <button key={symbol} onClick={() => handleSymbolClick(symbol)}>
            {symbol}
          </button>
        ))}
      </div>
    </div>
  );
};

export default Keyboard;

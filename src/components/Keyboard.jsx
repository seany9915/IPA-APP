import React, { useState } from 'react';
import Button from './Button';
import { ipaSymbols } from '../data/ipa';
import { extipaSymbols } from '../data/extipa';
import { englishIpaSymbols } from '../data/english';

const Keyboard = ({ activeSet, onActiveSetChange }) => {
  const [output, setOutput] = useState('');

  const handleSymbolClick = (symbol) => {
    if (symbol === 'Backspace') {
      setOutput(output.slice(0, -1));
    } else if (symbol === 'Enter') {
      setOutput(output + '\n');
    } else {
      setOutput(output + symbol);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(output);
  };

  const clearText = () => {
    setOutput('');
  };

  const renderSymbols = () => {
    let symbols;
    if (activeSet === 'ipa') {
      symbols = ipaSymbols;
    } else if (activeSet === 'extipa') {
      symbols = extipaSymbols;
    } else {
      symbols = englishIpaSymbols;
    }

    if (activeSet === 'english') {
      const { Stops, Affricates, Fricatives, Nasals, Approximants, Vowels, Diphthongs } = symbols;

      const renderGroup = (groupName, groupSymbols) => (
        <div key={groupName} className={`symbol-group symbol-group-${groupName.toLowerCase()}`}>
          <h3>{groupName}</h3>
          <div className="symbol-buttons">
            {groupSymbols.map((symbol) => {
              const isObject = typeof symbol === 'object';
              const symbolText = isObject ? symbol.symbol : symbol;
              const exampleText = isObject ? symbol.example : null;

              return (
                <button key={symbolText} onClick={() => handleSymbolClick(symbolText)}>
                  <span className="symbol-text">{symbolText}</span>
                  {exampleText && <span className="example-word">{exampleText}</span>}
                </button>
              );
            })}
          </div>
        </div>
      );

      return (
        <>
          {renderGroup('Stops', Stops)}
          {renderGroup('Affricates', Affricates)}
          {renderGroup('Fricatives', Fricatives)}
          <div className="consonant-cluster">
            {renderGroup('Nasals', Nasals)}
            {renderGroup('Approximants', Approximants)}
          </div>
          {renderGroup('Vowels', Vowels)}
          {renderGroup('Diphthongs', Diphthongs)}
        </>
      );
    }

    return Object.entries(symbols).map(([groupName, groupSymbols]) => (
      <div key={groupName} className="symbol-group">
        <h3>{groupName}</h3>
        <div className="symbol-buttons">
          {groupSymbols.map((symbol) => {
            const isObject = typeof symbol === 'object';
            const symbolText = isObject ? symbol.symbol : symbol;
            const exampleText = isObject ? symbol.example : null;

            return (
              <button key={symbolText} onClick={() => handleSymbolClick(symbolText)}>
                <span className="symbol-text">{symbolText}</span>
                {exampleText && <span className="example-word">{exampleText}</span>}
              </button>
            );
          })}
        </div>
      </div>
    ));
  };

  return (
    <div>
      <div className="output-area">
        <textarea value={output} readOnly />
        <div className="output-buttons">
          <button className="copy-button" onClick={copyToClipboard}>Copy</button>
          <button className="clear-button" onClick={clearText}>Clear</button>
          <button className="action-button" onClick={() => handleSymbolClick('Backspace')}>Backspace</button>
          <button className="action-button" onClick={() => handleSymbolClick('Enter')}>Enter</button>
        </div>
      </div>
      <div className={`symbol-keyboard symbol-keyboard-${activeSet}`}>
        {renderSymbols()}
      </div>
    </div>
  );
};

export default Keyboard;

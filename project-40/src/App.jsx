import React, { useState } from 'react';
import './App.css'; 

const App = () => {
  const [isBig, setIsBig] = useState(true);

  const toggleBoxes = () => {
    setIsBig(prev => !prev);
  };

  const boxes = [];

  for (let i = 0; i < 4; i++) {
    for (let j = 0; j < 4; j++) {
      boxes.push(
        <div
          key={`${i}-${j}`}
          className="box"
          style={{
            backgroundPosition: `${-j * 125}px ${-i * 125}px`,
          }}
        />
      );
    }
  }

  return (
    <div className="app">
      <button id="btn" className="magic" onClick={toggleBoxes}>
        Magic 🎩
      </button>
      <div
        id="boxes"
        className={`boxes ${isBig ? 'big' : ''}`}
      >
        {boxes}
      </div>
    </div>
  );
};

export default App;

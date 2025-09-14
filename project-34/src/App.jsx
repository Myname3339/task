import React, { useEffect, useRef, useState } from 'react';
import './App.css';

const numbers = [3, 2, 1, 'Go!'];

function App() {
  const [current, setCurrent] = useState(0);
  const [showFinal, setShowFinal] = useState(false);
  const spansRef = useRef([]);

  useEffect(() => {
    if (current < numbers.length) {
      const timer = setTimeout(() => {
        animate(current);
      }, 0);
      return () => clearTimeout(timer);
    }
  }, [current]);

  const animate = (idx) => {
    const el = spansRef.current[idx];
    if (!el) return;

    el.classList.add('in');

    const handleAnimationEnd = (e) => {
      if (e.animationName === 'goIn') {
        el.classList.remove('in');
        el.classList.add('out');
      } else if (e.animationName === 'goOut') {
        el.removeEventListener('animationend', handleAnimationEnd);
        setCurrent((prev) => prev + 1);
      }

      if (idx === numbers.length - 1) {
        setTimeout(() => {
          setShowFinal(true);
        }, 500);
      }
    };

    el.addEventListener('animationend', handleAnimationEnd);
  };

  const replay = () => {
    spansRef.current.forEach((span) => {
      span.classList.remove('in', 'out');
    });
    setShowFinal(false);
    setCurrent(0);
  };

  return (
    <div className="container">
      <div className={`counter ${showFinal ? 'hide' : ''}`}>
        <div className="nums">
          {numbers.map((num, i) => (
            <span key={i} ref={(el) => (spansRef.current[i] = el)}> {num} </span>
          ))}
        </div>
      </div>

      <div className={`final ${showFinal ? 'show' : ''}`}>
        <h1>Complete!</h1>
        <button id="replay" onClick={replay}>
          Replay
        </button>
      </div>
    </div>
  );
}

export default App;

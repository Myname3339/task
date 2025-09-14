import React, { useRef, useState, useEffect } from 'react';
import './App.css';

function App() {
  const [value, setValue] = useState(50); // Начальное значение
  const rangeRef = useRef(null);
  const labelRef = useRef(null);

  useEffect(() => {
    updateLabelPosition();
  }, [value]);

  const updateLabelPosition = () => {
    const range = rangeRef.current;
    const label = labelRef.current;

    const rangeWidth = parseFloat(getComputedStyle(range).getPropertyValue('width'));
    const labelWidth = parseFloat(getComputedStyle(label).getPropertyValue('width'));

    const min = +range.min || 0;
    const max = +range.max || 100;

    const left = value * (rangeWidth / max) - labelWidth / 2 + scale(value, min, max, 10, -10);

    label.style.left = `${left}px`;
  };

  const scale = (num, in_min, in_max, out_min, out_max) => {
    return ((num - in_min) * (out_max - out_min)) / (in_max - in_min) + out_min;
  };

  return (
    <div className="container">
      <h2>Custom Range Slider</h2>
      <div className="range-container">
        <input
          type="range"
          id="range"
          min="0"
          max="100"
          value={value}
          ref={rangeRef}
          onInput={(e) => setValue(+e.target.value)}
        />
        <label ref={labelRef}>{value}</label>
      </div>
    </div>
  );
}

export default App;

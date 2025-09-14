import { useState } from "react";
import "./App.css";

export default function App() {
  const goalLiters = 2; 
  const totalCups = 8;
  const cupVolume = goalLiters / totalCups; 

  const [fullCups, setFullCups] = useState(0);

  const handleClick = (idx) => {
    if (fullCups === idx + 1) {
      setFullCups(idx);
    } else {
      setFullCups(idx + 1);
    }
  };

  const percentage = (fullCups / totalCups) * 100;
  const remainedLiters = goalLiters - fullCups * cupVolume;

  return (
    <div className="app">
      <h1>Drink Water</h1>
      <h3>Goal: {goalLiters} Liters</h3>

      <div className="cup">

  {percentage > 0 && (
    <div
      className="percentage"
      style={{
        height: `${(percentage / 100) * 330}px`,
        bottom: 0,
      }}
    >
      {percentage.toFixed(0)}%
    </div>
  )}

  {percentage < 100 && (
    <div className="remained" style={{marginBottom:`${330 / totalCups * fullCups}px`}}>
      <span>{remainedLiters.toFixed(2)}L</span>
      <small>Remained</small>
    </div>
  )}
</div>

      <p className="text">
        Select how many glasses of water that you have drank
      </p>

      <div className="cups">
        {Array.from({ length: totalCups }).map((_, idx) => (
          <div
            key={idx}
            className={`cup cup-small ${idx < fullCups ? "full" : ""}`}
            onClick={() => handleClick(idx)}
          >
            {(cupVolume * 1000).toFixed(0)} ml
          </div>
        ))}
      </div>
    </div>
  );
}

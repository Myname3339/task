import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [num1, setNum1] = useState(0);
  const [num2, setNum2] = useState(0);
  const [num3, setNum3] = useState(0);

  useEffect(() => {
    const duration = 1500; 
    const fps = 10; 
    const steps = duration / fps;

    const target1 = 2500; 
    const target2 = 5000;
    const target3 = 10000;

    let currentStep = 0;

    const interval = setInterval(() => {
      currentStep++;

      setNum1(Math.min(Math.round((target1 / steps) * currentStep), target1));
      setNum2(Math.min(Math.round((target2 / steps) * currentStep), target2));
      setNum3(Math.min(Math.round((target3 / steps) * currentStep), target3));

      if (currentStep >= steps) {
        clearInterval(interval);
      }
    }, fps);

    return () => clearInterval(interval);
  }, []);

  return (
    <>
    <div className="counter-container">
      <i className="fab fa-twitter fa-3x"></i>
      <div className="counter" data-target="2500">{num1}</div>
      <span>Twitter Followers</span>
    </div>

    <div className="counter-container">
      <i className="fab fa-youtube fa-3x"></i>
      <div className="counter" data-target="5000">{num2}</div>
      <span>YouTube Subscribers</span>
    </div>

    <div className="counter-container">
      <i className="fab fa-facebook fa-3x"></i>
      <div className="counter" data-target="10000">{num3}</div>
      <span>Facebook Fans</span>
    </div>
    </>
  );
}

export default App;

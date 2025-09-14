import React, { useState, useEffect, useRef } from 'react';
import './App.css'; // Подключите стили, если у вас они есть

const insects = [
  {
    name: 'Fly',
    src: 'http://pngimg.com/uploads/fly/fly_PNG3946.png',
    alt: 'fly',
  },
  {
    name: 'Mosquito',
    src: 'http://pngimg.com/uploads/mosquito/mosquito_PNG18175.png',
    alt: 'mosquito',
  },
  {
    name: 'Spider',
    src: 'http://pngimg.com/uploads/spider/spider_PNG12.png',
    alt: 'spider',
  },
  {
    name: 'Roach',
    src: 'http://pngimg.com/uploads/roach/roach_PNG12163.png',
    alt: 'roach',
  },
];

export default function App() {
  const [screen, setScreen] = useState(0);
  const [selectedInsect, setSelectedInsect] = useState(null);
  const [time, setTime] = useState(0);
  const [score, setScore] = useState(0);
  const [insectsOnScreen, setInsectsOnScreen] = useState([]);
  const [showMessage, setShowMessage] = useState(false);

  const containerRef = useRef(null);

  // Timer
  useEffect(() => {
    let interval;
    if (screen === 2) {
      interval = setInterval(() => {
        setTime((prev) => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [screen]);

  // Add first insect after selecting
  useEffect(() => {
    if (screen === 2 && selectedInsect) {
      const timeout = setTimeout(() => {
        createInsect();
      }, 1000);
      return () => clearTimeout(timeout);
    }
  }, [screen, selectedInsect]);

  const formatTime = (seconds) => {
    const m = String(Math.floor(seconds / 60)).padStart(2, '0');
    const s = String(seconds % 60).padStart(2, '0');
    return `${m}:${s}`;
  };

  const getRandomLocation = () => {
    const width = window.innerWidth;
    const height = window.innerHeight;
    const x = Math.random() * (width - 200) + 100;
    const y = Math.random() * (height - 200) + 100;
    return { x, y };
  };

  const createInsect = () => {
    const { x, y } = getRandomLocation();
    const id = Date.now() + Math.random();
    const rotation = Math.random() * 360;

    setInsectsOnScreen((prev) => [
      ...prev,
      { id, x, y, rotation, src: selectedInsect.src, alt: selectedInsect.alt },
    ]);
  };

  const catchInsect = (id) => {
    setScore((prev) => {
      const newScore = prev + 1;
      if (newScore > 19) setShowMessage(true);
      return newScore;
    });

    // Remove caught insect after animation
    setTimeout(() => {
      setInsectsOnScreen((prev) => prev.filter((insect) => insect.id !== id));
    }, 2000);

    // Add two more insects
    setTimeout(createInsect, 1000);
    setTimeout(createInsect, 1500);
  };

  return (
    <div>
      {/* Screen 1: Start */}
      {screen === 0 && (
        <div className="screen">
          <h1>Catch The Insect</h1>
          <button className="btn" onClick={() => setScreen(1)}>Play Game</button>
        </div>
      )}

      {/* Screen 2: Choose insect */}
      {screen === 1 && (
        <div className="screen">
          <h1>What is your "favorite" insect?</h1>
          <ul className="insects-list">
            {insects.map((insect) => (
              <li key={insect.alt}>
                <button
                  className="choose-insect-btn"
                  onClick={() => {
                    setSelectedInsect(insect);
                    setScreen(2);
                  }}
                >
                  <p>{insect.name}</p>
                  <img src={insect.src} alt={insect.alt} />
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Screen 3: Game */}
      {screen === 2 && (
        <div className="screen game-container" ref={containerRef}>
          <h3 className="time">Time: {formatTime(time)}</h3>
          <h3 className="score">Score: {score}</h3>
          <h5 className={`message ${showMessage ? 'visible' : ''}`}>
            Are you annoyed yet? <br />
            You are playing an impossible game!!
          </h5>

          {/* Insects */}
          {insectsOnScreen.map((insect) => (
            <div
              key={insect.id}
              className="insect"
              style={{ top: insect.y, left: insect.x, position: 'absolute' }}
              onClick={() => catchInsect(insect.id)}
            >
              <img
                src={insect.src}
                alt={insect.alt}
                style={{ transform: `rotate(${insect.rotation}deg)` }}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

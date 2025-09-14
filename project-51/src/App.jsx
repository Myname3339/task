import React, { useState, useEffect, useRef } from 'react';
import './App.css'; // Для стилей, если используете CSS переменные

export default function App() {
  const totalSeconds = 600;
  const [playing, setPlaying] = useState(false);
  const [currentSeconds, setCurrentSeconds] = useState(totalSeconds);
  const intervalRef = useRef(null);

  // Форматирование времени (мм:сс)
  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Вычисление угла для конусного прогресса
  const calcDeg = () => {
    return `${360 - (currentSeconds / totalSeconds) * 360}deg`;
  };

  // Эффект запуска и остановки таймера
  useEffect(() => {
    if (playing) {
      intervalRef.current = setInterval(() => {
        setCurrentSeconds((prev) => {
          if (prev <= 1) {
            clearInterval(intervalRef.current);
            setPlaying(false);
            return totalSeconds;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      clearInterval(intervalRef.current);
    }

    return () => clearInterval(intervalRef.current);
  }, [playing]);

  // Сброс таймера
  const resetAll = () => {
    clearInterval(intervalRef.current);
    setPlaying(false);
    setCurrentSeconds(totalSeconds);
  };

  return (
    <div className="bg-gray-700 flex justify-center items-center min-h-screen">
      <div className="bg-gray-900 p-16 rounded-2xl shadow w-full max-w-sm">
        <h1 className="text-4xl text-center text-white">Timer</h1>

        {/* Таймерный круг */}
        <div
          className="flex items-center justify-center w-60 h-60 mx-auto my-10 rounded-full relative"
          style={{
            background: `conic-gradient(#00f0ff ${calcDeg()}, #2d3748 0deg)`,
          }}
        >
          <p className="text-blue-200 relative text-5xl z-10">
            {formatTime(currentSeconds)}
          </p>

          {/* Внутренний круг */}
          <div className="w-[calc(100%-4px)] aspect-square bg-gray-800 rounded-full absolute inset-[2px]"></div>

          {/* Указатель */}
          <div
            className="hand h-1/2 absolute top-0 origin-bottom"
            style={{
              transform: `rotate(${( parseFloat(calcDeg()))}deg)`,
            }}
          >
            <span className="w-2 h-2 bg-white rounded-full absolute -top-1 -left-1"></span>
          </div>
        </div>

        {/* Кнопки управления */}
        <div className="flex justify-center gap-6">
          <button
            onClick={resetAll}
            className="flex justify-center items-center w-10 h-10 bg-blue-300 rounded-full"
          >
            <i className="fas fa-refresh"></i>
          </button>

          <button
            onClick={() => setPlaying(!playing)}
            className={`flex justify-center items-center w-10 h-10 rounded-full ${
              playing ? 'bg-green-500' : 'bg-blue-300'
            }`}
          >
            <i className={`fas ${playing ? 'fa-pause' : 'fa-play'}`}></i>
          </button>
        </div>
      </div>
    </div>
  );
}

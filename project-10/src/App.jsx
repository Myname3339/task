import { useState, useEffect } from "react";
import "./app.css"; // Подключи стили, если они есть

export default function DadJokes() {
  const [joke, setJoke] = useState("Loading joke...");

  const generateJoke = async () => {
    const config = {
      headers: {
        Accept: "application/json",
      },
    };

    try {
      const res = await fetch("https://icanhazdadjoke.com", config);
      const data = await res.json();
      setJoke(data.joke);
    } catch (error) {
      setJoke("Failed to load joke 😢");
    }
  };

  useEffect(() => {
    generateJoke();
  }, []);

  return (
    <div className="container">
      <h3>Don't Laugh Challenge</h3>
      <div className="joke">{joke}</div>
      <button className="btn" onClick={generateJoke}>
        Get Another Joke
      </button>
    </div>
  );
}

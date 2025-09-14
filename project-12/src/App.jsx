
import { useState } from "react";
import './App.css'

function App() {
  const [activeFaq, setActiveFaq] = useState([false, false, false, false, false]);

  const toggleFaq = (index) => {
    setActiveFaq((prev) => {
      const newActive = [...prev];
      newActive[index] = !newActive[index];
      return newActive;
    });
  };

  const questions = [
    "Why shouldn't we trust atoms?",
    "What do you call someone with no body and no nose?",
    "What's the object-oriented way to become wealthy?",
    "How many tickles does it take to tickle an octopus?",
    "What is: 1 + 1?",
  ];

  const answers = [
    "They make up everything",
    "Nobody knows.",
    "Inheritance.",
    "Ten-tickles!",
    "Depends on who are you asking.",
  ];

  return (
    <>
      <h1>Frequently Asked Questions</h1>
      <div className="faq-container">
        {questions.map((q, i) => (
          <div key={i} className={`faq ${activeFaq[i] ? "active" : ""}`}>
            <h3 className="faq-title">{q}</h3>
            <p className="faq-text">{answers[i]}</p>
            <button
              className={activeFaq[i] ? "faq-toggle active" : "faq-toggle"}
              onClick={() => toggleFaq(i)}
            >
              <i className="fas fa-chevron-down"></i>
              <i className="fas fa-times"></i>
            </button>
          </div>
        ))}
      </div>
    </>
  );
}

export default App;

import React, { useState } from 'react'
import  './App.css';
const quizData = [
  {
    question: "Which language runs in a web browser?",
    a: "Java",
    b: "C",
    c: "Python",
    d: "JavaScript",
    correct: "d",
  },
  {
    question: "What does CSS stand for?",
    a: "Central Style Sheets",
    b: "Cascading Style Sheets",
    c: "Cascading Simple Sheets",
    d: "Cars SUVs Sailboats",
    correct: "b",
  },
  {
    question: "What does HTML stand for?",
    a: "Hypertext Markup Language",
    b: "Hypertext Markdown Language",
    c: "Hyperloop Machine Language",
    d: "Helicopters Terminals Motorboats Lamborginis",
    correct: "a",
  },
  {
    question: "What year was JavaScript launched?",
    a: "1996",
    b: "1995",
    c: "1994",
    d: "none of the above",
    correct: "b",
  },
];

export default function App() {
  const [currentQuiz, setCurrentQuiz] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState("")
  const [score, setScore] = useState(0)
  const [isFinished, setIsFinished] = useState(false)

  const currentQuestion = quizData[currentQuiz]

  const handleSubmit = () => {
    if (!selectedAnswer) return;

    if (selectedAnswer === currentQuestion.correct) {
      setScore(score + 1)
    }

    setSelectedAnswer("")

    if (currentQuiz + 1 < quizData.length) {
      setCurrentQuiz(currentQuiz + 1)
    } else {
      setIsFinished(true)
    }
  }

  const handleRestart = () => {
    setCurrentQuiz(0)
    setSelectedAnswer("")
    setScore(0)
    setIsFinished(false)
  }

  return (
    <div style={styles.container}>
      {!isFinished ? (
        <>
          <h2>{currentQuestion.question}</h2>
          <ul style={styles.ul}>
            {['a', 'b', 'c', 'd'].map(key => (
              <li key={key} style={styles.li}>
                <label>
                  <input
                    type="radio"
                    name="answer"
                    value={key}
                    checked={selectedAnswer === key}
                    onChange={() => setSelectedAnswer(key)}
                  />
                  {" "}{currentQuestion[key]}
                </label>
              </li>
            ))}
          </ul>
          <button onClick={handleSubmit}>Submit</button>
        </>
      ) : (
        <>
          <h2>You answered {score}/{quizData.length} questions correctly</h2>
          <button onClick={handleRestart}>Reload</button>
        </>
      )}
    </div>
  )
}

const styles = {
  container: {
    width: '400px',
    margin: '50px auto',
    padding: '20px',
    backgroundColor: 'white',
    borderRadius: '8px',
    boxShadow: '0 0 10px rgba(0,0,0,0.1)',
    fontFamily: 'Arial, sans-serif'
  },
  ul: {
    listStyle: 'none',
    padding: 0
  },
  li: {
    marginBottom: '10px'
  }
}

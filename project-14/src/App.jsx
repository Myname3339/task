import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  function act(params) {
    if (count) {
      setCount(false)
    }else{
     setCount(true)
    }
    
  }
  return (
        <nav className={count?"active":""} id="nav">
      <ul>
        <li><a href="#">Home</a></li>
        <li><a href="#">Works</a></li>
        <li><a href="#">About</a></li>
        <li><a href="#">Contact</a></li>
      </ul>
      <button className="icon" id="toggle" onClick={act}>
        <div className="line line1"></div>
        <div className="line line2"></div>
      </button>
    </nav>
  )
}

export default App

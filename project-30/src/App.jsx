import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [text, setText] = useState('') 
  const [index, setIndex] = useState(1) 
  const [speed, setSpeed] = useState(1) 
  const fullText = 'We Love Programming!'

  useEffect(() => {
    const timeout = setTimeout(() => {
      setText(fullText.slice(0, index))
      setIndex(prev => (prev >= fullText.length ? 1 : prev + 1))
    }, 300 / speed)

    return () => clearTimeout(timeout) 
  }, [index, speed])

  const handleSpeedChange = (e) => {
    const value = Number(e.target.value)
    setSpeed(value)
  }

  return (
    <div className='body'>
    <div className="container">
      <h1>{text}</h1>

      <div className="controls">
        <label htmlFor="speed">Speed:</label>
        <input type="number" id="speed" min="1" max="10" step="1" value={speed} onChange={handleSpeedChange} />
      </div>
    </div>
    </div>
  )
}

export default App

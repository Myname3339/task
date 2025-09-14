import { useState, useRef } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(false)
  const input = useRef(null);
function btn(params) {
  if (count == false) {
    setCount(true)
    input.current.unfocus();
  }else{
    setCount(false)
    input.current.focus();
  }
  
}
  return (
    <>
      <div className={count?"search active":"search"}>
      <input type="text" className="input" placeholder="Search..." ref={input}></input>
      <button className="btn" onClick={btn}>
        <i className="fas fa-search"></i>
      </button>
    </div>
    </>
  )
}

export default App

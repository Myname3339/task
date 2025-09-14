import { useState } from 'react'
import './App.css';


function App() {
  const [left, setLeft] = useState(false)
  const [right, setRight] = useState(false)
  function fleft(params) {
    setLeft(true)
    setRight(false)
  }
  function fright(params) {
    setRight(true)
    setLeft(false)
  }
  
  return (
    <>
      <div className={left ?"container hover-left" :right ? "container hover-right":"container"}>
      <div className="split left" onClick={'fleft'}>
        <h1>Playstation 5</h1>
        <a className="btn" >Buy Now</a>
      </div> 
      <div className="split right" onClick={'fright'}>
        <h1>XBox Series X</h1>
        <a className="btn" >Buy Now</a>
      </div>
    </div>
    </>
  )
}

export default App

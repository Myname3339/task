import React, { useEffect, useState } from 'react';
import './App.css';
function App() {
const [count, setCount] = useState(100)
  useEffect(() => {
    const interval = setInterval(() => {
      setCount(data => data - 1);
    }, 22);
    return () => clearInterval(interval)
  }, []); 

  return (
    <div className='div'>
    <img className="img"  style={{ filter: count >= 0 ? `blur(${count}px)` : `blur(0px)` }} src="https://images.unsplash.com/photo-1576161787924-01bb08dad4a4?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=2104&q=80"/>
    <section className="bg"></section>
    <div className="loading-text">{count >= 0? `${count}%`:''}</div>
  </div>);
}

export default App;

import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [idx, setIdx] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setIdx(prev => {
        const newIdx = prev + 1
        return newIdx > 3 ? 0 : newIdx
      })
    }, 2000)

    return () => clearInterval(interval) 
  }, [])

  const handleRightClick = () => {
    setIdx(prev => (prev + 1 > 3 ? 0 : prev + 1))
  }

  const handleLeftClick = () => {
    setIdx(prev => (prev - 1 < 0 ? 3 : prev - 1))
  }

  return (
    <div className="carousel">
      <div className="image-container" style={{ transform: `translateX(${-idx * 500}px)` }}>
        <img
          src="https://images.unsplash.com/photo-1599394022918-6c2776530abb?ixlib=rb-1.2.1&auto=format&fit=crop&w=1458&q=80"
          alt="first-image"
        />
        <img
          src="https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?ixlib=rb-1.2.1&auto=format&fit=crop&w=1500&q=80"
          alt="second-image"
        />
        <img
          src="https://images.unsplash.com/photo-1599423300746-b62533397364?ixlib=rb-1.2.1&auto=format&fit=crop&w=1500&q=80"
          alt="third-image"
        />
        <img
          src="https://images.unsplash.com/photo-1599561046251-bfb9465b4c44?ixlib=rb-1.2.1&auto=format&fit=crop&w=1492&q=80"
          alt="fourth-image"
        />
      </div>

      <div className="buttons-container">
        <button className="btn" onClick={handleLeftClick}>Prev</button>
        <button className="btn" onClick={handleRightClick}>Next</button>
      </div>
    </div>
  )
}

export default App

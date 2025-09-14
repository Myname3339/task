import { useEffect, useState } from 'react'
import './App.css'

const slides = [
  "https://images.unsplash.com/photo-1549880338-65ddcdfd017b?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=2100&q=80",
  "https://images.unsplash.com/photo-1511593358241-7eea1f3c84e5?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=1934&q=80",
  "https://images.unsplash.com/photo-1495467033336-2effd8753d51?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=2100&q=80",
  "https://images.unsplash.com/photo-1522735338363-cc7313be0ae0?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=2689&q=80",
  "https://images.unsplash.com/photo-1559087867-ce4c91325525?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=2100&q=80"
]

function App() {
  const [activeIndex, setActiveIndex] = useState(0)

  const goNext = () => {
    setActiveIndex((prev) => (prev + 1) % slides.length)
  }

  const goPrev = () => {
    setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length)
  }

  useEffect(() => {
    document.body.style.backgroundImage = `url('${slides[activeIndex]}')`
  }, [activeIndex])

  return (
    <div className="slider-container">
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`slide ${index === activeIndex ? 'active' : ''}`}
        ></div>
      ))}

      <button className="arrow left-arrow" onClick={goPrev}>
        <i className="fas fa-arrow-left"></i>
      </button>

      <button className="arrow right-arrow" onClick={goNext}>
        <i className="fas fa-arrow-right"></i>
      </button>
    </div>
  )
}

export default App

import { useState } from 'react'
import './App.css'

function App() {
  const [currentActive, setCurrentActive] = useState(1)

  function next() {
    let newStep = currentActive + 1
    if (newStep > 4) newStep = 4
    setCurrentActive(newStep)
    requestAnimationFrame(update) // Обновим DOM после перерисовки
  }

  function prev() {
    let newStep = currentActive - 1
    if (newStep < 1) newStep = 1
    setCurrentActive(newStep)
    requestAnimationFrame(update)
  }

  function update() {
    const circles = document.querySelectorAll('.circle')
    const progress = document.getElementById('progress')
    const prevBtn = document.getElementById('prev')
    const nextBtn = document.getElementById('next')

    circles.forEach((circle, idx) => {
      if (idx < currentActive) {
        circle.classList.add('active')
      } else {
        circle.classList.remove('active')
      }
    })

    const actives = document.querySelectorAll('.circle.active')
    const progressWidth = ((actives.length - 1) / (circles.length - 1)) * 100
    progress.style.width = `${progressWidth}%`

    prevBtn.disabled = currentActive === 1
    nextBtn.disabled = currentActive === circles.length
  }

  // Вызываем update при первом рендере
  update()

  return (
    <>
      <div className="container">
        <div className="progress-container">
          <div className="progress" id="progress"></div>
          <div className="circle active">1</div>
          <div className="circle">2</div>
          <div className="circle">3</div>
          <div className="circle">4</div>
        </div>

        <button onClick={prev} className="btn" id="prev" disabled>
          Prev
        </button>
        <button onClick={next} className="btn" id="next">
          Next
        </button>
      </div>
    </>
  )
}

export default App

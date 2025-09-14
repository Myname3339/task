import { useEffect } from 'react'
import './App.css'

function App() {
  useEffect(() => {
    const sliderContainer = document.querySelector('.slider-container')
    const slideRight = document.querySelector('.right-slide')
    const slideLeft = document.querySelector('.left-slide')
    const upButton = document.querySelector('.up-button')
    const downButton = document.querySelector('.down-button')
    const slidesLength = slideRight.querySelectorAll('div').length

    let activeSlideIndex = 0
    slideLeft.style.top = `-${(slidesLength - 1) * 100}vh`

    const changeSlide = (direction) => {
      const sliderHeight = sliderContainer.clientHeight
      if (direction === 'up') {
        activeSlideIndex++
        if (activeSlideIndex > slidesLength - 1) {
          activeSlideIndex = 0
        }
      } else {
        activeSlideIndex--
        if (activeSlideIndex < 0) {
          activeSlideIndex = slidesLength - 1
        }
      }

      slideRight.style.transform = `translateY(-${activeSlideIndex * sliderHeight}px)`
      slideLeft.style.transform = `translateY(${activeSlideIndex * sliderHeight}px)`
    }

    upButton.addEventListener('click', () => changeSlide('up'))
    downButton.addEventListener('click', () => changeSlide('down'))

    return () => {
      upButton.removeEventListener('click', () => changeSlide('up'))
      downButton.removeEventListener('click', () => changeSlide('down'))
    }
  }, [])

  return (
    <div className="body">
      <div className="slider-container">
        <div className="left-slide">
          <div style={{ backgroundColor: '#FD3555' }}>
            <h1>Nature flower</h1>
            <p>all in pink</p>
          </div>
          <div style={{ backgroundColor: '#2A86BA' }}>
            <h1>Bluuue Sky</h1>
            <p>with it's mountains</p>
          </div>
          <div style={{ backgroundColor: '#252E33' }}>
            <h1>Lonely castle</h1>
            <p>in the wilderness</p>
          </div>
          <div style={{ backgroundColor: '#FFB866' }}>
            <h1>Flying eagle</h1>
            <p>in the sunset</p>
          </div>
        </div>
        <div className="right-slide">
          <div style={{ backgroundImage: "url('https://images.unsplash.com/photo-1508768787810-6adc1f613514?auto=format&fit=crop&w=1350&q=80')" }}></div>
          <div style={{ backgroundImage: "url('https://images.unsplash.com/photo-1519981593452-666cf05569a9?auto=format&fit=crop&w=715&q=80')" }}></div>
          <div style={{ backgroundImage: "url('https://images.unsplash.com/photo-1486899430790-61dbf6f6d98b?auto=format&fit=crop&w=1002&q=80')" }}></div>
          <div style={{ backgroundImage: "url('https://images.unsplash.com/photo-1510942201312-84e7962f6dbb?auto=format&fit=crop&w=1050&q=80')" }}></div>
        </div>
        <div className="action-buttons">
          <button className="down-button">
            <i className="fas fa-arrow-down">⇩</i>
          </button>
          <button className="up-button">
            <i className="fas fa-arrow-up">⇧</i>
          </button>
        </div>
      </div>
    </div>
  )
}

export default App

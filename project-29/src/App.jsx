import { useRef, useState } from 'react'
import './App.css'

function App() {
  const [likes, setLikes] = useState(0)
  const [hearts, setHearts] = useState([])
  const clickTimeRef = useRef(0)
  const imageRef = useRef(null)

  const handleClick = (e) => {
    const now = new Date().getTime()

    if (clickTimeRef.current === 0) {
      clickTimeRef.current = now
    } else {
      if (now - clickTimeRef.current < 800) {
        addHeart(e)
        setLikes((prev) => prev + 1)
        clickTimeRef.current = 0
      } else {
        clickTimeRef.current = now
      }
    }
  }

  const addHeart = (e) => {
    const bounds = imageRef.current.getBoundingClientRect()
    const x = e.clientX - bounds.left
    const y = e.clientY - bounds.top

    const newHeart = {id: Date.now() , x , y}

    setHearts((prev) => [...prev, newHeart])

    setTimeout(() => {
      setHearts((prev) => prev.filter((heart) => heart.id !== newHeart.id))
    }, 1000)
  }

  return (
    <div className="container">
      <h3>Double click on the image to <i className="fas fa-heart"></i> it</h3>
      <small>You liked it <span>{likes}</span> times</small>

      <div className="loveMe" ref={imageRef} onClick={handleClick} >
        {hearts.map((heart) => (
          <i key={heart.id} className="fas fa-heart heart" style={{ top: heart.y, left: heart.x }} ></i>
        ))}
      </div>
    </div>
  )
}

export default App

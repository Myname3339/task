import { useEffect, useRef } from 'react'
import './App.css'

function App() {
  const boxesRef = useRef([])

  useEffect(() => {
    const checkBoxes = () => {
      const triggerBottom = window.innerHeight / 5 * 4

      boxesRef.current.forEach((box) => {
        if (!box) return
        const boxTop = box.getBoundingClientRect().top

        if (boxTop < triggerBottom) {
          box.classList.add('show')
        } else {
          box.classList.remove('show')
        }
      })
    }

    window.addEventListener('scroll', checkBoxes)
    checkBoxes()

    return () => window.removeEventListener('scroll', checkBoxes)
  }, [])

  return (
    <>
      <h1>Scroll to see the animation</h1>
      <div className="box" ref={data => boxesRef.current[0] = data}><h2>Content</h2></div>
      <div className="box" ref={data => boxesRef.current[1] = data}><h2>Content</h2></div>
      <div className="box" ref={data => boxesRef.current[2] = data}><h2>Content</h2></div>
      <div className="box" ref={data => boxesRef.current[3] = data}><h2>Content</h2></div>
      <div className="box" ref={data => boxesRef.current[4] = data}><h2>Content</h2></div>
      <div className="box" ref={data => boxesRef.current[5] = data}><h2>Content</h2></div>
      <div className="box" ref={data => boxesRef.current[6] = data}><h2>Content</h2></div>
      <div className="box" ref={data => boxesRef.current[7] = data}><h2>Content</h2></div>
      <div className="box" ref={data => boxesRef.current[8] = data}><h2>Content</h2></div>
      <div className="box" ref={data => boxesRef.current[9] = data}><h2>Content</h2></div>
      <div className="box" ref={data => boxesRef.current[10] = data}><h2>Content</h2></div>
      <div className="box" ref={data => boxesRef.current[11] = data}><h2>Content</h2></div>
      <div className="box" ref={data => boxesRef.current[12] = data}><h2>Content</h2></div>
    </>
  )
}

export default App

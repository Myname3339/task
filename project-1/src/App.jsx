import { useState } from 'react'
import './App.css'

function App() {
  const [div1, setDiv1] = useState(false)
  const [div2, setDiv2] = useState(false)
  const [div3, setDiv3] = useState(false)
  const [div4, setDiv4] = useState(false)
  const [div5, setDiv5] = useState(false)

  const div1f = () => { setDiv1(!div1); setDiv2(false); setDiv3(false); setDiv4(false); setDiv5(false); }
  const div2f = () => { setDiv1(false); setDiv2(!div2); setDiv3(false); setDiv4(false); setDiv5(false); }
  const div3f = () => { setDiv1(false); setDiv2(false); setDiv3(!div3); setDiv4(false); setDiv5(false); }
  const div4f = () => { setDiv1(false); setDiv2(false); setDiv3(false); setDiv4(!div4); setDiv5(false); }
  const div5f = () => { setDiv1(false); setDiv2(false); setDiv3(false); setDiv4(false); setDiv5(!div5); }

  return (
    <div className="container">
      <div onClick={div1f} className={div1 ? "panel active" : "panel"} style={{backgroundImage: `url('https://images.unsplash.com/photo-1558979158-65a1eaa08691?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=1350&q=80')`}}>
        <h3>Explore The World</h3>
      </div>
      <div onClick={div2f} className={div2 ? "panel active" : "panel"} style={{backgroundImage: `url('https://images.unsplash.com/photo-1572276596237-5db2c3e16c5d?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=1350&q=80')`}}>
        <h3>Wild Forest</h3>
      </div>
      <div onClick={div3f} className={div3 ? "panel active" : "panel"} style={{backgroundImage: `url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=1353&q=80')`}}>
        <h3>Sunny Beach</h3>
      </div>
      <div onClick={div4f} className={div4 ? "panel active" : "panel"} style={{backgroundImage: `url('https://images.unsplash.com/photo-1551009175-8a68da93d5f9?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=1351&q=80')`}}>
        <h3>City on Winter</h3>
      </div>
      <div onClick={div5f} className={div5 ? "panel active" : "panel"} style={{backgroundImage: `url('https://images.unsplash.com/photo-1549880338-65ddcdfd017b?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=1350&q=80')`}}>
        <h3>Mountains - Clouds</h3>
      </div>
    </div>
  )
}

export default App
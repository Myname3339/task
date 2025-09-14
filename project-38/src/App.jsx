import { useState } from 'react'
import './App.css'

function App() {
  const [count1, setCount1] = useState('show')
  const [count2, setCount2] = useState([])
  const [count3, setCount3] = useState([])
  const [count4, setCount4] = useState([])
  function b1(params) {
    setCount1('show')
    setCount2([])
    setCount3([])
    setCount4([])
  }
  function b2(params) {
    setCount1([])
    setCount2('show')
    setCount3([])
    setCount4([])
  }
  function b3(params) {
    setCount1([])
    setCount2([])
    setCount3('show')
    setCount4([])
  }
  function b4(params) {
    setCount1([])
    setCount2([])
    setCount3([])
    setCount4('show')
  }
  return (
    <>
      <div class="phone">
      <img src="https://images.unsplash.com/photo-1480074568708-e7b720bb3f09?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=1053&q=80" alt="home" className= {`content ${count1}`}></img>
      <img src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=1050&q=80" alt="work" className={`content ${count2}`}></img>
      <img src="https://images.unsplash.com/photo-1471107340929-a87cd0f5b5f3?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=1266&q=80" alt="blog" className={`content ${count3}`}></img>
      <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=1351&q=80" alt="about" className={`content ${count4}`}></img>
      <nav>
        <ul>
          <li className={count1 ? 'active': ''} onClick={b1}>
            <i className="fas fa-home" ></i>
            <p>Home</p>
          </li>
          <li className={count2 ? 'active': ''} onClick={b2}>
            <i className="fas fa-box"></i>
            <p>Work</p>
          </li>
          <li className={count3 ? 'active': ''} onClick={b3}>
            <i className="fas fa-book-open"></i>
            <p>Blog</p>
          </li>
          <li className={count4 ? 'active': ''} onClick={b4}>
            <i className="fas fa-users"></i>
            <p>About Us</p>
          </li>
        </ul>
      </nav>
    </div>
    </>
  )
}

export default App

import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState('')
  const [boolean, setBoolean] = useState(false)

  const [style, setStyle] = useState('active')
  const [style1, setStyle1] = useState('')
  const [style2, setStyle2] = useState('')

  function imoje(e) {
    setCount(e)
    if (e === 'Unhappy') {
      setStyle('active')
      setStyle1('')
      setStyle2('')
    } else if (e === 'Neutral') {
      setStyle('')
      setStyle1('active')
      setStyle2('')
    } else {
      setStyle('')
      setStyle1('')
      setStyle2('active')
    }
  }

  function delet() {
    setBoolean(true)
  }

  const body0 = (
    <div id="panel" className="panel-container">
      <strong>
        How satisfied are you with our <br /> customer support performance?
      </strong>
      <div className="ratings-container">
        <div className={`rating ${style}`} onClick={() => imoje('Unhappy')}>
          <img
            src="https://img.icons8.com/external-neu-royyan-wijaya/64/000000/external-emoji-neumojis-smiley-neu-royyan-wijaya-17.png"
            alt=""
          />
          <small>Unhappy</small>
        </div>

        <div className={`rating ${style1}`} onClick={() => imoje('Neutral')}>
          <img
            src="https://img.icons8.com/external-neu-royyan-wijaya/64/000000/external-emoji-neumojis-smiley-neu-royyan-wijaya-3.png"
            alt=""
          />
          <small>Neutral</small>
        </div>

        <div className={`rating ${style2}`} onClick={() => imoje('Satisfied')}>
          <img
            src="https://img.icons8.com/external-neu-royyan-wijaya/64/000000/external-emoji-neumojis-smiley-neu-royyan-wijaya-30.png"
            alt=""
          />
          <small>Satisfied</small>
        </div>
      </div>
      <button className="btn" id="send" onClick={delet}>
        Send Review
      </button>
    </div>
  )

  const body1 = (
    <div>
      <i className="fas fa-heart"></i>
      <strong>Thank You!</strong>
      <br />
      <strong>Feedback: {count}</strong>
      <p>We'll use your feedback to improve our customer support</p>
    </div>
  )

  return <>{boolean ? body1 : body0}</>
}

export default App

import React, { useState, useRef } from 'react'; import './App.css';

const getRandomLower = () => String.fromCharCode(Math.floor(Math.random() * 26) + 97);
const getRandomUpper = () => String.fromCharCode(Math.floor(Math.random() * 26) + 65);
const getRandomNumber = () => String.fromCharCode(Math.floor(Math.random() * 10) + 48);
const getRandomSymbol = () => { const symbols = '!@#$%^&*(){}[]=<>/,.'; return symbols[Math.floor(Math.random() * symbols.length)]; };

const randomFunc = { lower: getRandomLower, upper: getRandomUpper, number: getRandomNumber, symbol: getRandomSymbol };

function App() {
  const [length, setLength] = useState(20);
  const [hasUpper, setHasUpper] = useState(true);
  const [hasLower, setHasLower] = useState(true);
  const [hasNumber, setHasNumber] = useState(true);
  const [hasSymbol, setHasSymbol] = useState(true);
  const [password, setPassword] = useState('');
  const passwordRef = useRef(null);

  const generatePassword = () => {
    const typesCount = hasLower + hasUpper + hasNumber + hasSymbol;
    const typesArr = [{ lower: hasLower }, { upper: hasUpper }, { number: hasNumber }, { symbol: hasSymbol }].filter((item) => Object.values(item)[0]);
    if (typesCount === 0) { setPassword(''); return; }
    let generatedPassword = '';
    for (let i = 0; i < length; i += typesCount) {
      typesArr.forEach((type) => {
        const funcName = Object.keys(type)[0];
        generatedPassword += randomFunc[funcName]();
      });
    }
    setPassword(generatedPassword.slice(0, length));
  };

  const copyToClipboard = () => {
    if (passwordRef.current) {
      navigator.clipboard.writeText(password);
      alert('Password copied to clipboard!');
    }
  };

  return (
    <div className="container">
      <h2>Password Generator</h2>
      <div className="result-container">
        <span ref={passwordRef} id="result">{password}</span>
        <button className="btn" onClick={copyToClipboard}><i className="far fa-clipboard"></i></button>
      </div>
      <div className="settings">
        <div className="setting">
          <label>Password Length</label>
          <input type="number" min="4" max="20" value={length} onChange={(e) => setLength(+e.target.value)} />
        </div>
        <div className="setting">
          <label>Include uppercase letters</label>
          <input type="checkbox" checked={hasUpper} onChange={(e) => setHasUpper(e.target.checked)} />
        </div>
        <div className="setting">
          <label>Include lowercase letters</label>
          <input type="checkbox" checked={hasLower} onChange={(e) => setHasLower(e.target.checked)} />
        </div>
        <div className="setting">
          <label>Include numbers</label>
          <input type="checkbox" checked={hasNumber} onChange={(e) => setHasNumber(e.target.checked)} />
        </div>
        <div className="setting">
          <label>Include symbols</label>
          <input type="checkbox" checked={hasSymbol} onChange={(e) => setHasSymbol(e.target.checked)} />
        </div>
      </div>
      <button className="btn btn-large" onClick={generatePassword}>Generate Password</button>
    </div>
  );
}

export default App;

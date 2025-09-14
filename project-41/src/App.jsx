import React, { useRef, useEffect } from 'react';
import './App.css';

const VerifyAccount = () => {
  const inputRefs = useRef([]);

  useEffect(() => {
    inputRefs.current[0]?.focus();
  }, []);

  const handleChange = (e, idx) => {
    const value = e.target.value;

    if (value.length > 1) {
      e.target.value = value.charAt(value.length - 1);
    }

    if (value >= '0' && value <= '9') {
      if (idx < inputRefs.current.length - 1) {
        inputRefs.current[idx + 1].focus();
      }
    } else {
      e.target.value = '';
    }
  };

  const handleKeyDown = (e, idx) => {
    if (e.key === 'Backspace' && e.target.value === '') {
      if (idx > 0) {
        inputRefs.current[idx - 1].focus();
      }
    }
  };

  return (
    <div className="container">
      <h2>Verify Your Account</h2>
      <p>
        We emailed you the six digit code to <strong>cool_guy@email.com</strong><br />
        Enter the code below to confirm your email address.
      </p>
      <div className="code-container">
        {Array.from({ length: 6 }).map((_, idx) => (
          <input
            key={idx}
            type="text"
            className="code"
            placeholder="0"
            maxLength={1}
            inputMode="numeric"
            ref={(el) => (inputRefs.current[idx] = el)}
            onChange={(e) => handleChange(e, idx)}
            onKeyDown={(e) => handleKeyDown(e, idx)}
          />
        ))}
      </div>
      <small className="info">
        This is design only. We didn't actually send you an email as we don't have your email, right?
      </small>
    </div>
  );
};

export default VerifyAccount;

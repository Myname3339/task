import { useState, useEffect } from "react";
import "./App.css";

export default function KeyCodeViewer() {
  const [keyData, setKeyData] = useState({
    key: "Press any key to get the keyCode",
    keyCode: "",
    code: "",
  });

  useEffect(() => {
    const handleKeyDown = (event) => {
      setKeyData({
        key: event.key === " " ? "Space" : event.key,
        keyCode: event.keyCode,
        code: event.code,
      });
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <div id="insert">
      {keyData.keyCode ? (
        <>
          <div className="key">
            {keyData.key}
            <small>event.key</small>
          </div>
          <div className="key">
            {keyData.keyCode}
            <small>event.keyCode</small>
          </div>
          <div className="key">
            {keyData.code}
            <small>event.code</small>
          </div>
        </>
      ) : (
        <div className="key">{keyData.key}</div>
      )}
    </div>
  );
}

import { useRef } from "react";
import "./app.css"; 

import applause from "./applause.mp3";
import boo from "./boo.mp3";
import gasp from "./gasp.mp3";
import tada from "./tada.mp3";
import victory from "./victory.mp3";
import wrong from "./wrong.mp3";

const sounds = {applause,boo,gasp,tada,victory,wrong,};

export default function SoundBoard() {
  const audioRefs = useRef({});
  const stopSongs = () => {
    Object.values(audioRefs.current).forEach((audio) => {
      audio.pause();
      audio.currentTime = 0;
    });
  };
  const playSound = (sound) => {
    stopSongs();
    audioRefs.current[sound].play();
  };
  return (
    <div className="sound-board">
      {Object.entries(sounds).map(([name, src]) => (
        <audio key={name} ref={(el) => (audioRefs.current[name] = el)} src={src}/>
      ))}
      <div id="buttons">
        {Object.keys(sounds).map((sound) => (
          <button key={sound} className="btn" onClick={() => playSound(sound)}>{sound}</button>
        ))}
      </div>
    </div>
  );
}

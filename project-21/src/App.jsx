import { useState } from "react";
import "./app.css";

function App() {
  const [dragged, setDragged] = useState(null);
  const [containers, setContainers] = useState([0, 1, 2, 3, 4]);

  const handleDragStart = (e, index) => {
    setDragged(index);
    setTimeout(() => e.target.classList.add("invisible"), 0);
  };

  const handleDragEnd = (e) => {
    e.target.classList.remove("invisible");
  };

  const handleDrop = (targetIndex) => {
    if (dragged === null) return;
    const newContainers = [...containers];
    newContainers[dragged] = null;
    newContainers[targetIndex] = 0;
    setContainers(newContainers);
    setDragged(null);
  };

  return (
    <div className="board">
      {containers.map((item, index) => (
        <div key={index} className="empty" onDragOver={(e) => e.preventDefault()} onDrop={() => handleDrop(index)} >
          {item === 0 && (
            <div className="fill" draggable="true" onDragStart={(e) => handleDragStart(e, index)} onDragEnd={handleDragEnd}/>
          )}
        </div>
      ))}
    </div>
  );
}

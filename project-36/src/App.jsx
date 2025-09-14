import React, { useState } from 'react'
import './App.css' 

const colors = ['#e74c3c', '#8e44ad', '#3498db', '#e67e22', '#2ecc71']
const SQUARES = 500

const Hoverboard = () => {
  const [hoveredIdx, setHoveredIdx] = useState(null)
  const [colorMap, setColorMap] = useState({})

  const getRandomColor = () => {
    return colors[Math.floor(Math.random() * colors.length)]
  }

  const setColor = (index) => {
    const color = getRandomColor()
    setColorMap(prev => ({
      ...prev,
      [index]: color
    }))
  }

  const removeColor = (index) => {
    setColorMap(prev => ({
      ...prev,
      [index]: null
    }))
  }

  return (
    <div className="container">
      {Array.from({ length: SQUARES }).map((_, index) => {
        const color = colorMap[index]
        return (
          <div key={index} className="square" onMouseOver={() => setColor(index)} onMouseOut={() => removeColor(index)} style={{   background: color || '#1d1d1d',   boxShadow: color     ? `0 0 2px ${color}, 0 0 10px ${color}`     : '0 0 2px #000', }}/>
        )
      })}
    </div>
  )
}

export default Hoverboard

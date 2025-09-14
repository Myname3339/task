import React, { useEffect, useState } from 'react'
import './App.css'

const unsplashURL = 'https://source.unsplash.com/random/'
const rows = 5
const cols = 3
const totalImages = rows * cols

export default function App() {
  const [images, setImages] = useState([])

  useEffect(() => {
    const newImages = []

    for (let i = 0; i < totalImages; i++) {
      const size = getRandomSize()
      const url = `${unsplashURL}${size}?sig=${i}`
      newImages.push(url)
    }

    setImages(newImages)
  }, [])

  function getRandomSize() {
    return `${getRandomNr()}x${getRandomNr()}`
  }

  function getRandomNr() {
    return Math.floor(Math.random() * 10) + 300
  }

  return (
    <body>
    <div className="container">
      <h1 className="title">Random Image Feed</h1>
      <div className="image-grid">
        {images.map((src, index) => (
          <img key={index} src={src} alt={`Random ${index}`} />
        ))}
      </div>
    </div>
    </body>
  )
}

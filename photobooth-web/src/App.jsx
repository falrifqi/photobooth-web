import { useEffect, useRef, useState } from 'react'

export default function App() {
  const videoRef = useRef(null)
  const canvasRef = useRef(null)

  const [photos, setPhotos] = useState([])
  const [theme, setTheme] = useState('pink')

  const themes = {
    pink: 'linear-gradient(135deg,#ffd1dc,#fff)',
    retro: 'linear-gradient(135deg,#f6d365,#fda085)',
    dark: 'linear-gradient(135deg,#232526,#414345)',
    love: 'linear-gradient(135deg,#ff758c,#ff7eb3)',
  }

  useEffect(() => {
    startCamera()
  }, [])

  const startCamera = async () => {
    const stream = await navigator.mediaDevices.getUserMedia({
      video: true,
      audio: false,
    })

    if (videoRef.current) {
      videoRef.current.srcObject = stream
    }
  }

  const capturePhoto = () => {
    const video = videoRef.current
    const canvas = canvasRef.current

    canvas.width = video.videoWidth
    canvas.height = video.videoHeight

    const ctx = canvas.getContext('2d')
    ctx.drawImage(video, 0, 0)

    const image = canvas.toDataURL('image/png')
    setPhotos((prev) => [...prev, image])
  }

  return (
    <div
      style={{
        minHeight: '100vh',
        padding: 30,
        background: themes[theme],
        fontFamily: 'Arial',
      }}
    >
      <h1 style={{ fontSize: 40 }}>Photobooth Website 📸</h1>

      <div style={{ display: 'flex', gap: 10, marginBottom: 20 }}>
        {Object.keys(themes).map((item) => (
          <button
            key={item}
            onClick={() => setTheme(item)}
            style={{
              padding: '10px 20px',
              borderRadius: 20,
              border: 'none',
              cursor: 'pointer',
            }}
          >
            {item}
          </button>
        ))}
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 300px',
          gap: 30,
        }}
      >
        <div>
          <div
            style={{
              position: 'relative',
              overflow: 'hidden',
              borderRadius: 30,
              background: '#000',
            }}
          >
            <video
              ref={videoRef}
              autoPlay
              playsInline
              muted
              style={{
                width: '100%',
                maxHeight: 600,
                objectFit: 'cover',
              }}
            />

            <button
              onClick={capturePhoto}
              style={{
                position: 'absolute',
                bottom: 20,
                left: '50%',
                transform: 'translateX(-50%)',
                width: 80,
                height: 80,
                borderRadius: '50%',
                border: '5px solid #ccc',
                background: '#fff',
                cursor: 'pointer',
              }}
            />
          </div>

          <canvas ref={canvasRef} style={{ display: 'none' }} />

          <div
            style={{
              marginTop: 20,
              display: 'grid',
              gridTemplateColumns: 'repeat(4,1fr)',
              gap: 10,
            }}
          >
            {photos.map((photo, index) => (
              <img
                key={index}
                src={photo}
                alt="capture"
                style={{
                  width: '100%',
                  height: 120,
                  objectFit: 'cover',
                  borderRadius: 20,
                }}
              />
            ))}
          </div>
        </div>

        <div
          style={{
            background: '#fff',
            padding: 20,
            borderRadius: 30,
            height: 'fit-content',
          }}
        >
          <h2>Photostrip</h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {photos.slice(0, 4).map((photo, index) => (
              <img
                key={index}
                src={photo}
                alt="strip"
                style={{
                  width: '100%',
                  height: 150,
                  objectFit: 'cover',
                  borderRadius: 20,
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

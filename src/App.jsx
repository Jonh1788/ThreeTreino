import { useState } from 'react'
import './App.css'
import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import Experience from './scene/Experience'
function App() {
  return (
    <>
      <div style={{
        position: 'fixed',
        inset: 0
      }}>
        
      <Canvas
        shadows
        camera={{
          position: [6,6,6],
          fov: 50,
          near: 0.1,
          far: 1000
        }}
      >
        <Experience />
        <OrbitControls makeDefault />
      </Canvas> 

      </div>
    </>
  )
}

export default App

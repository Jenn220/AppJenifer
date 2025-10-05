import { useState } from 'react'

import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
  
      
      {/* Tarjeta o cuadro borde */}
      <div style={{
        backgroundColor: '#1a1a1a',
        border: '2px solid #059b5fff',
        borderRadius: '15px',
        padding: '30px',
        margin: '20px auto',
        maxWidth: '500px',
        boxShadow: '0 4px 20px rgba(42, 134, 91, 0.3)'
      }}>
        <h2 style={{
          color: '#72fcb0ff',
          marginBottom: '25px',
          fontSize: '28px'
        }}>
          🌌 Información Personal
        </h2>
        
        <div style={{ textAlign: 'left', lineHeight: '2' }}>
          <p style={{ 
            fontSize: '18px',
            margin: '10px 0',
            color: '#fff'
          }}>
            <strong style={{ color: '#16cd80ff' }}> Nombre:</strong> Jeeeeeeee Aaaaaa
          </p>
          
          <p style={{ 
            fontSize: '18px',
            margin: '10px 0',
            color: '#fff'
          }}>
            <strong style={{ color: '#16cd80ff' }}> Correo:</strong> jng.jenn@gmail.com
          </p>
          
          <p style={{ 
            fontSize: '18px',
            margin: '10px 0',
            color: '#fff'
          }}>
            <strong style={{ color: '#16cd80ff' }}> Edad:</strong> 22 años
          </p>

          <p style={{ 
            fontSize: '18px',
            margin: '10px 0',
            color: '#fff'
          }}>
            <strong style={{ color: '#16cd80ff' }}> Número:</strong> 0912345678
          </p>

          <p style={{ 
            fontSize: '18px',
            margin: '10px 0',
            color: '#fff'
          }}>
            <strong style={{ color: '#16cd80ff' }}> Direccion:</strong> Ecuador-123
          </p>
        </div>
      </div>

      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.tsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  )
}

export default App
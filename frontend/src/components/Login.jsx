import { useState } from 'react'

export default function Login({ onLogin }) {
  const [correo, setCorreo] = useState('')
  const [contraseña, setContraseña] = useState('')
  const [mensaje, setMensaje] = useState('')

  const handleLogin = async (e) => {
    e.preventDefault()
    setMensaje('⏳ Iniciando sesión...')

    try {
      const res = await fetch('http://localhost:4000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ correo, contraseña }),
      })
      const data = await res.json()

      if (res.ok) {
        setMensaje('✅ Login exitoso')
        onLogin(data.usuario)
        localStorage.setItem('token', data.token)
      } else {
        setMensaje('❌ ' + (data.msg || 'Error en login'))
      }
    } catch (error) {
      console.error(error)
      setMensaje('❌ Error de conexión con el backend')
    }
  }

  return (
    <form onSubmit={handleLogin} style={{ marginTop: '20px' }}>
      <div>
        <input
          type="email"
          placeholder="Correo"
          value={correo}
          onChange={(e) => setCorreo(e.target.value)}
          style={{ padding: '10px', margin: '5px', width: '250px' }}
        />
      </div>
      <div>
        <input
          type="password"
          placeholder="Contraseña"
          value={contraseña}
          onChange={(e) => setContraseña(e.target.value)}
          style={{ padding: '10px', margin: '5px', width: '250px' }}
        />
      </div>
      <button type="submit" style={{ padding: '10px 20px', marginTop: '10px' }}>
        Iniciar sesión
      </button>
      <p>{mensaje}</p>
    </form>
  )
}

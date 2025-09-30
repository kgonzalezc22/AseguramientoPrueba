import { useState } from 'react'
import Login from './components/Login'
import AdminPanel from './components/AdminPanel'
import DirectorPanel from './components/DirectorPanel'
import MaestroPanel from './components/MaestroPanel'

export default function App() {
  const [usuario, setUsuario] = useState(null)

  const handleLogout = () => {
    setUsuario(null)
    localStorage.removeItem('token')
  }

  const renderPanel = () => {
    if (!usuario) return <Login onLogin={setUsuario} />

    switch (usuario.rol) {
      case 'admin':
        return <AdminPanel usuario={usuario} onLogout={handleLogout} />
      case 'director':
        return <DirectorPanel usuario={usuario} onLogout={handleLogout} />
      case 'maestro':
        return <MaestroPanel usuario={usuario} onLogout={handleLogout} />
      default:
        return (
          <div>
            <h2>Bienvenido, {usuario.nombre}</h2>
            <p>Rol desconocido: {usuario.rol}</p>
            <button onClick={handleLogout}>Cerrar sesión</button>
          </div>
        )
    }
  }

  return (
    <div style={{ fontFamily: 'Arial', textAlign: 'center', marginTop: '50px' }}>
      <h1>📚 Sistema de Control de Notas</h1>
      {renderPanel()}
    </div>
  )
}

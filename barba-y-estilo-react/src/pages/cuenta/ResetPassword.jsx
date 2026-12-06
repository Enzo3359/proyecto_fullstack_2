import { useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { restablecerContrasena } from '../../data/usuarios'

function ResetPassword() {
  const [searchParams] = useSearchParams()
  const token = searchParams.get('token') || ''
  const navigate = useNavigate()

  const [nuevaContrasena, setNuevaContrasena] = useState('')
  const [confirmacion, setConfirmacion] = useState('')
  const [error, setError] = useState('')
  const [enviando, setEnviando] = useState(false)
  const [listo, setListo] = useState(false)

  async function manejarEnvio(e) {
    e.preventDefault()
    setError('')

    if (nuevaContrasena !== confirmacion) {
      setError('Las contraseñas no coinciden.')
      return
    }

    setEnviando(true)
    try {
      await restablecerContrasena({ token, nuevaContrasena })
      setListo(true)
      setTimeout(() => navigate('/login'), 2000)
    } catch (err) {
      setError(err.message)
    } finally {
      setEnviando(false)
    }
  }

  if (!token) {
    return (
      <main className="container py-5" style={{ maxWidth: '400px' }}>
        <h1 className="text-center">Barba y Estilo</h1>
        <p className="text-danger text-center mt-4">
          Este enlace no es válido. Solicita uno nuevo desde "¿Olvidaste tu contraseña?".
        </p>
        <Link to="/forgot-password" className="d-block text-center mt-3">Solicitar enlace</Link>
      </main>
    )
  }

  return (
    <main className="container py-5" style={{ maxWidth: '400px' }}>
      <h1 className="text-center">Barba y Estilo</h1>
      <p className="text-center text-uppercase small">- Barbería -</p>

      <h2 className="h4 mt-4">Restablecer contraseña</h2>

      {listo ? (
        <p className="text-success fw-bold">¡Contraseña actualizada! Redirigiendo al login...</p>
      ) : (
        <form onSubmit={manejarEnvio}>
          {error && <p className="text-danger">{error}</p>}
          <div className="mb-3">
            <label htmlFor="nuevaContrasena" className="form-label">Nueva contraseña:</label>
            <input
              type="password"
              className="form-control"
              id="nuevaContrasena"
              value={nuevaContrasena}
              onChange={(e) => setNuevaContrasena(e.target.value)}
              required
              minLength={6}
            />
          </div>
          <div className="mb-3">
            <label htmlFor="confirmacion" className="form-label">Confirma la nueva contraseña:</label>
            <input
              type="password"
              className="form-control"
              id="confirmacion"
              value={confirmacion}
              onChange={(e) => setConfirmacion(e.target.value)}
              required
              minLength={6}
            />
          </div>
          <button type="submit" className="btn btn-danger w-100" disabled={enviando}>
            {enviando ? 'Guardando...' : 'Restablecer contraseña'}
          </button>
        </form>
      )}

      <Link to="/login" className="d-block mt-3">Volver a Login</Link>
    </main>
  )
}

export default ResetPassword

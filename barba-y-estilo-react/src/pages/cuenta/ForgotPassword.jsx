import { useState } from 'react'
import { Link } from 'react-router-dom'
import { recuperarContrasena } from '../../data/usuarios'

function ForgotPassword() {
  const [correo, setCorreo] = useState('')
  const [enviado, setEnviado] = useState(false)
  const [enviando, setEnviando] = useState(false)
  const [error, setError] = useState('')

  async function manejarEnvio(e) {
    e.preventDefault()
    setError('')
    setEnviando(true)

    try {
      await recuperarContrasena({ correo })
      setEnviado(true)
    } catch (err) {
      setError(err.message)
    } finally {
      setEnviando(false)
    }
  }

  return (
    <main className="container py-5" style={{ maxWidth: '400px' }}>
      <h1 className="text-center">Barba y Estilo</h1>
      <p className="text-center text-uppercase small">- Barbería -</p>

      <h2 className="h4 mt-4">¿Olvidaste tu contraseña?</h2>
      <p>Introduce tu correo electrónico y te enviaremos un enlace para restablecerla.</p>

      {enviado ? (
        <p className="text-success fw-bold">
          Si el correo existe, te enviamos un enlace para restablecer tu contraseña.
        </p>
      ) : (
        <form onSubmit={manejarEnvio}>
          {error && <p className="text-danger">{error}</p>}
          <div className="mb-3">
            <label htmlFor="correo" className="form-label">Correo Electrónico:</label>
            <input
              type="email"
              className="form-control"
              id="correo"
              value={correo}
              onChange={(e) => setCorreo(e.target.value)}
              required
              placeholder="ejemplo@correo.com"
            />
          </div>

          <button type="submit" className="btn btn-danger w-100" disabled={enviando}>
            {enviando ? 'Enviando...' : 'Enviar enlace'}
          </button>
        </form>
      )}

      <Link to="/login" className="d-block mt-3">Volver a Login</Link>
    </main>
  )
}

export default ForgotPassword

import { useState } from 'react'
import { cambiarContrasena } from '../data/usuarios'

function FormularioCambiarContrasena() {
  const [contrasenaActual, setContrasenaActual] = useState('')
  const [contrasenaNueva, setContrasenaNueva] = useState('')
  const [contrasenaConfirmar, setContrasenaConfirmar] = useState('')
  const [mensajeSeguridad, setMensajeSeguridad] = useState('')
  const [esError, setEsError] = useState(false)
  const [enviando, setEnviando] = useState(false)

  async function manejarCambio(e) {
    e.preventDefault()
    setMensajeSeguridad('')

    if (contrasenaNueva !== contrasenaConfirmar) {
      setEsError(true)
      setMensajeSeguridad('Las contraseñas no coinciden.')
      return
    }

    setEnviando(true)
    try {
      await cambiarContrasena({ contrasenaActual, contrasenaNueva })
      setEsError(false)
      setMensajeSeguridad('Contraseña actualizada.')
      setContrasenaActual('')
      setContrasenaNueva('')
      setContrasenaConfirmar('')
    } catch (error) {
      setEsError(true)
      setMensajeSeguridad(error.message)
    } finally {
      setEnviando(false)
    }
  }

  return (
    <section>
      <h2 className="h4">Seguridad de la cuenta</h2>
      <form onSubmit={manejarCambio}>
        <div className="mb-3">
          <label htmlFor="contrasena-actual" className="form-label">Contraseña Actual:</label>
          <input
            type="password"
            className="form-control"
            id="contrasena-actual"
            value={contrasenaActual}
            onChange={(e) => setContrasenaActual(e.target.value)}
            required
          />
        </div>

        <div className="mb-3">
          <label htmlFor="contrasena-nueva" className="form-label">Contraseña Nueva:</label>
          <input
            type="password"
            className="form-control"
            id="contrasena-nueva"
            value={contrasenaNueva}
            onChange={(e) => setContrasenaNueva(e.target.value)}
            required
            minLength={6}
          />
        </div>

        <div className="mb-3">
          <label htmlFor="contrasena-confirmar" className="form-label">Confirmar Contraseña:</label>
          <input
            type="password"
            className="form-control"
            id="contrasena-confirmar"
            value={contrasenaConfirmar}
            onChange={(e) => setContrasenaConfirmar(e.target.value)}
            required
            minLength={6}
          />
        </div>

        {mensajeSeguridad && (
          <p className={esError ? 'text-danger fw-bold' : 'text-success fw-bold'}>
            {mensajeSeguridad}
          </p>
        )}

        <button type="submit" className="btn btn-danger" disabled={enviando}>
          {enviando ? 'Cambiando...' : 'Cambiar contraseña'}
        </button>
      </form>
    </section>
  )
}

export default FormularioCambiarContrasena

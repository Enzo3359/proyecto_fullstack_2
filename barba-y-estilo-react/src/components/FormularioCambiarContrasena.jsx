import { useState } from 'react'

function FormularioCambiarContrasena() {
  const [contrasenaNueva, setContrasenaNueva] = useState('')
  const [contrasenaConfirmar, setContrasenaConfirmar] = useState('')
  const [mensajeSeguridad, setMensajeSeguridad] = useState('')

  function cambiarContrasena(e) {
    e.preventDefault()

    if (contrasenaNueva !== contrasenaConfirmar) {
      setMensajeSeguridad('Las contraseñas no coinciden.')
      return
    }

    setMensajeSeguridad('Contraseña actualizada.')
    setContrasenaNueva('')
    setContrasenaConfirmar('')
  }

  return (
    <section>
      <h2 className="h4">Seguridad de la cuenta</h2>
      <form onSubmit={cambiarContrasena}>
        <div className="mb-3">
          <label htmlFor="contrasena-actual" className="form-label">Contraseña Actual:</label>
          <input type="password" className="form-control" id="contrasena-actual" required />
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
          />
        </div>

        {mensajeSeguridad && (
          <p className={mensajeSeguridad === 'Contraseña actualizada.' ? 'text-success fw-bold' : 'text-danger fw-bold'}>
            {mensajeSeguridad}
          </p>
        )}

        <button type="submit" className="btn btn-danger">Cambiar contraseña</button>
      </form>
    </section>
  )
}

export default FormularioCambiarContrasena

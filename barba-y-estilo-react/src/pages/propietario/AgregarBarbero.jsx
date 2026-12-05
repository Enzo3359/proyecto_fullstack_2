import { useState } from 'react'
import { crearCuentaBarbero } from '../../data/usuarios'

function AgregarBarbero() {
  const [nombre, setNombre] = useState('')
  const [correo, setCorreo] = useState('')
  const [contrasena, setContrasena] = useState('')
  const [mensaje, setMensaje] = useState('')
  const [exito, setExito] = useState('')
  const [cargando, setCargando] = useState(false)

  async function manejarEnvio(e) {
    e.preventDefault()
    setCargando(true)
    setMensaje('')
    setExito('')
    try {
      const barbero = await crearCuentaBarbero({ nombre, correo, contrasena })
      setExito(`Cuenta creada para ${barbero.nombre}. Ya puede iniciar sesión con el correo y la contraseña que definiste.`)
      setNombre('')
      setCorreo('')
      setContrasena('')
    } catch (error) {
      setMensaje(error.message)
    } finally {
      setCargando(false)
    }
  }

  return (
    <main className="container py-5" style={{ maxWidth: '400px' }}>
      <h1>Agregar Barbero</h1>
      <p className="text-secondary">
        Crea la cuenta de acceso de un nuevo barbero. El correo debe terminar en <strong>@barbayestilo.com</strong>.
      </p>

      <form onSubmit={manejarEnvio}>
        <div className="mb-3">
          <label htmlFor="nombre" className="form-label">Nombre Completo:</label>
          <input
            type="text"
            className="form-control"
            id="nombre"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            required
            placeholder="Ingrese su nombre"
          />
        </div>

        <div className="mb-3">
          <label htmlFor="correo" className="form-label">Correo Electrónico:</label>
          <input
            type="email"
            className="form-control"
            id="correo"
            value={correo}
            onChange={(e) => setCorreo(e.target.value)}
            required
            placeholder="nombre@barbayestilo.com"
          />
        </div>

        <div className="mb-3">
          <label htmlFor="contrasena" className="form-label">Contraseña inicial:</label>
          <input
            type="password"
            className="form-control"
            id="contrasena"
            value={contrasena}
            onChange={(e) => setContrasena(e.target.value)}
            required
            placeholder="Mínimo 6 caracteres"
          />
        </div>

        {mensaje && <p className="text-danger fw-bold">{mensaje}</p>}
        {exito && <p className="text-success fw-bold">{exito}</p>}

        <button type="submit" className="btn btn-danger w-100" disabled={cargando}>
          {cargando ? 'Creando cuenta...' : 'Crear cuenta de barbero'}
        </button>
      </form>
    </main>
  )
}

export default AgregarBarbero

import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { obtenerMiPerfil, actualizarMiPerfil } from '../../data/barberos'

function EditarPerfilBarbero() {
  const navigate = useNavigate()
  const [perfil, setPerfil] = useState(null)

  const [nombre, setNombre] = useState('')
  const [telefono, setTelefono] = useState('')
  const [especialidad, setEspecialidad] = useState('')
  const [descripcion, setDescripcion] = useState('')
  const [guardando, setGuardando] = useState(false)

  const [contrasenaNueva, setContrasenaNueva] = useState('')
  const [contrasenaConfirmar, setContrasenaConfirmar] = useState('')
  const [mensajeSeguridad, setMensajeSeguridad] = useState('')

  useEffect(() => {
    obtenerMiPerfil().then((p) => {
      setPerfil(p)
      setNombre(p.nombre)
      setTelefono(p.telefono || '')
      setEspecialidad(p.especialidad || '')
      setDescripcion(p.descripcion || '')
    })
  }, [])

  async function guardarDatos(e) {
    e.preventDefault()
    setGuardando(true)
    try {
      await actualizarMiPerfil({ nombre, telefono, especialidad, descripcion })
      navigate('/barbero/perfil')
    } catch (error) {
      alert(error.message)
    } finally {
      setGuardando(false)
    }
  }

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

  if (!perfil) {
    return <main className="container py-5"><p className="text-secondary">Cargando perfil...</p></main>
  }

  return (
    <main className="container py-5" style={{ maxWidth: '500px' }}>
      <h1>Editar perfil</h1>

      <section className="mb-5">
        <h2 className="h4">Datos personales</h2>
        <form onSubmit={guardarDatos}>
          <div className="mb-3">
            <label htmlFor="nombre" className="form-label">Nombre:</label>
            <input type="text" className="form-control" id="nombre" value={nombre} onChange={(e) => setNombre(e.target.value)} required />
          </div>

          <div className="mb-3">
            <label htmlFor="correo" className="form-label">Correo Electrónico:</label>
            <input type="email" className="form-control" id="correo" value={perfil.correo} disabled readOnly />
            <div className="form-text">El correo no se puede editar: es el que usas para iniciar sesión.</div>
          </div>

          <div className="mb-3">
            <label htmlFor="telefono" className="form-label">Número de Teléfono:</label>
            <input type="tel" className="form-control" id="telefono" value={telefono} onChange={(e) => setTelefono(e.target.value)} />
          </div>

          <div className="mb-3">
            <label htmlFor="especialidad" className="form-label">Especialidad:</label>
            <input type="text" className="form-control" id="especialidad" value={especialidad} onChange={(e) => setEspecialidad(e.target.value)} required />
          </div>

          <div className="mb-3">
            <label htmlFor="descripcion" className="form-label">Descripción (se muestra en "Conócenos"):</label>
            <textarea className="form-control" id="descripcion" rows="3" value={descripcion} onChange={(e) => setDescripcion(e.target.value)} />
          </div>

          <button type="submit" className="btn btn-danger" disabled={guardando}>
            {guardando ? 'Guardando...' : 'Guardar cambios'}
          </button>
        </form>
      </section>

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
    </main>
  )
}

export default EditarPerfilBarbero

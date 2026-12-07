import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { obtenerMiPerfil, actualizarMiPerfil } from '../../data/barberos'
import FormularioCambiarContrasena from '../../components/FormularioCambiarContrasena'
import CargandoPagina from '../../components/CargandoPagina'
import ErrorPagina from '../../components/ErrorPagina'

function EditarPerfilBarbero() {
  const navigate = useNavigate()
  const [perfil, setPerfil] = useState(null)
  const [error, setError] = useState('')

  const [nombre, setNombre] = useState('')
  const [telefono, setTelefono] = useState('')
  const [especialidad, setEspecialidad] = useState('')
  const [descripcion, setDescripcion] = useState('')
  const [guardando, setGuardando] = useState(false)

  useEffect(() => {
    obtenerMiPerfil().then((p) => {
      setPerfil(p)
      setNombre(p.nombre)
      setTelefono(p.telefono || '')
      setEspecialidad(p.especialidad || '')
      setDescripcion(p.descripcion || '')
    }).catch((e) => setError(e.message))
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

  if (error) {
    return <ErrorPagina texto={error} />
  }

  if (!perfil) {
    return <CargandoPagina texto="Cargando perfil..." />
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

      <FormularioCambiarContrasena />
    </main>
  )
}

export default EditarPerfilBarbero

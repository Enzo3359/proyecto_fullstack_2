import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { obtenerMiPerfil, actualizarMiPerfil } from '../../data/barberos'
import CargandoPagina from '../../components/CargandoPagina'
import ErrorPagina from '../../components/ErrorPagina'

function PerfilBarbero() {
  const [perfil, setPerfil] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    obtenerMiPerfil().then(setPerfil).catch((e) => setError(e.message))
  }, [])

  function manejarNotificaciones(e) {
    // Preferencia local a la sesión del navegador: el backend aún no tiene
    // un campo de notificaciones editable desde el frontend.
    setPerfil((actual) => ({ ...actual, notificaciones: e.target.checked }))
  }

  if (error) {
    return <ErrorPagina texto={error} />
  }

  if (!perfil) {
    return <CargandoPagina texto="Cargando perfil..." />
  }

  return (
    <main className="container py-5">
      <h1>Perfil del Barbero</h1>
      <p>Administra tu información y preferencias</p>

      <section className="mb-4">
        <h2 className="h4">Información personal</h2>
        <dl>
          <dt>Nombre Completo</dt>
          <dd>{perfil.nombre}</dd>
          <dt>Correo Institucional</dt>
          <dd>{perfil.correo}</dd>
          <dt>Teléfono</dt>
          <dd>{perfil.telefono || '—'}</dd>
          <dt>Especialidad</dt>
          <dd>{perfil.especialidad}</dd>
          <dt>Descripción (visible en "Conócenos")</dt>
          <dd>{perfil.descripcion || '—'}</dd>
        </dl>
      </section>

      <section className="mb-4">
        <h2 className="h4">Preferencias de la cuenta</h2>
        <div className="form-check">
          <input
            className="form-check-input"
            type="checkbox"
            id="notificaciones"
            checked={perfil.notificaciones}
            onChange={manejarNotificaciones}
          />
          <label className="form-check-label" htmlFor="notificaciones">Recibir notificaciones</label>
        </div>
      </section>

      <Link to="/barbero/perfil/editar" className="btn btn-outline-light">Editar Perfil</Link>
    </main>
  )
}

export default PerfilBarbero

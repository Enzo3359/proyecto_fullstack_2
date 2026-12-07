import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { obtenerSesion } from '../../data/usuarios'
import { obtenerAgendaDeBarbero } from '../../data/reservas'
import { obtenerMisCortes } from '../../data/cortes'
import { formatearCLP, fechaLocalISO } from '../../utils/formato'
import CargandoPagina from '../../components/CargandoPagina'
import ErrorPagina from '../../components/ErrorPagina'

function DashboardBarbero() {
  const sesion = obtenerSesion()
  const [hoyISO] = useState(() => fechaLocalISO())
  const [reservas, setReservas] = useState([])
  const [cortes, setCortes] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    Promise.all([obtenerAgendaDeBarbero(), obtenerMisCortes()])
      .then(([r, c]) => { setReservas(r); setCortes(c) })
      .catch((e) => setError(e.message))
      .finally(() => setCargando(false))
  }, [])

  const reservasHoy = [...reservas]
    .filter((r) => r.fecha === hoyISO)
    .sort((a, b) => a.hora.localeCompare(b.hora))
  const completadasHoy = reservasHoy.filter((r) => r.pagada).length

  const ingresosTotales = cortes.reduce((suma, c) => suma + Number(c.montoCorte), 0)
  const ultimos = cortes.slice(-5).reverse()

  if (cargando) {
    return <CargandoPagina texto="Cargando tu panel..." />
  }

  if (error) {
    return <ErrorPagina texto={error} />
  }

  return (
    <main className="container py-5">
      <h1 className="h3">A darle, {sesion.nombre.split(' ')[0]}.</h1>
      <p className="text-secondary">Tus manos tienen un gran día por delante.</p>

      <div className="row row-cols-2 row-cols-md-4 g-3 my-4">
        <div className="col">
          <div className="card bg-dark border-danger text-center h-100">
            <div className="card-body">
              <h2 className="h6">Citas hoy</h2>
              <p className="h4 fw-bold mb-0">{reservasHoy.length}</p>
            </div>
          </div>
        </div>
        <div className="col">
          <div className="card bg-dark border-danger text-center h-100">
            <div className="card-body">
              <h2 className="h6">Completadas hoy</h2>
              <p className="h4 fw-bold mb-0">{completadasHoy}</p>
            </div>
          </div>
        </div>
        <div className="col">
          <div className="card bg-dark border-danger text-center h-100">
            <div className="card-body">
              <h2 className="h6">Total de cortes</h2>
              <p className="h4 fw-bold mb-0">{cortes.length}</p>
            </div>
          </div>
        </div>
        <div className="col">
          <div className="card bg-dark border-danger text-center h-100">
            <div className="card-body">
              <h2 className="h6">Ingresos generados</h2>
              <p className="h4 fw-bold mb-0">{formatearCLP(ingresosTotales)}</p>
            </div>
          </div>
        </div>
      </div>

      <p className="small text-secondary">Turno habitual: 10:00 - 20:00</p>

      <h2 className="h5 mt-4 mb-3">Agenda de hoy</h2>
      {reservasHoy.length === 0 ? (
        <p className="text-secondary">No tienes citas agendadas para hoy.</p>
      ) : (
        <div className="row row-cols-1 row-cols-md-3 g-3 mb-4">
          {reservasHoy.map((r) => (
            <div className="col" key={r.id}>
              <div className="card bg-dark border-secondary h-100 p-3">
                <div className="d-flex justify-content-between">
                  <strong>{r.hora}</strong>
                  <span className={r.pagada ? 'text-success small' : 'text-warning small'}>
                    {r.pagada ? '✓ Completado' : 'Pendiente'}
                  </span>
                </div>
                <p className="mb-1 fw-bold">{r.nombre}</p>
                <p className="small text-secondary mb-0">{r.servicio}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      <Link to="/barbero/cortes" className="btn btn-outline-light mb-5">Cobrar reservas y registrar cortes</Link>

      <h2 className="h5 mb-3">Últimos cortes realizados</h2>
      <div className="table-responsive">
        <table className="table table-dark table-striped">
          <thead>
            <tr>
              <th>Cliente</th>
              <th>Servicio</th>
              <th>Fecha</th>
              <th>Importe</th>
            </tr>
          </thead>
          <tbody>
            {ultimos.length === 0 ? (
              <tr><td colSpan="4" className="text-center text-secondary">Aún no hay cortes registrados.</td></tr>
            ) : (
              ultimos.map((c) => (
                <tr key={c.id}>
                  <td>{c.cliente}</td>
                  <td>{c.servicio}</td>
                  <td>{c.fecha}</td>
                  <td>{formatearCLP(c.montoCorte)}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </main>
  )
}

export default DashboardBarbero

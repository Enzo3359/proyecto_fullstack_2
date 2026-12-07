import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { obtenerBarberos } from '../../data/barberos'
import { obtenerReservas } from '../../data/reservas'
import { obtenerCortes } from '../../data/cortes'
import { formatearCLP, fechaLocalISO } from '../../utils/formato'
import CargandoPagina from '../../components/CargandoPagina'
import ErrorPagina from '../../components/ErrorPagina'

function DashboardPropietario() {
  const [barberos, setBarberos] = useState([])
  const [reservas, setReservas] = useState([])
  const [cortes, setCortes] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')
  const [hoy] = useState(() => new Date())
  const hoyISO = fechaLocalISO(hoy)
  const mesActual = hoyISO.slice(0, 7)

  useEffect(() => {
    Promise.all([obtenerBarberos(), obtenerReservas(), obtenerCortes()])
      .then(([b, r, c]) => { setBarberos(b); setReservas(r); setCortes(c) })
      .catch((e) => setError(e.message))
      .finally(() => setCargando(false))
  }, [])

  const completadas = reservas.filter((r) => r.pagada).length
  const pendientes = reservas.length - completadas
  const ingresosCobrados = cortes.reduce((suma, c) => suma + Number(c.montoCorte), 0)

  const equipoHoy = barberos.map((b) => {
    const reservasDelBarbero = reservas.filter((r) => r.barberoCorreo === b.correo)
    const hoyDelBarbero = reservasDelBarbero.filter((r) => r.fecha === hoyISO)
    return {
      ...b,
      citasHoy: hoyDelBarbero.length,
      completadasHoy: hoyDelBarbero.filter((r) => r.pagada).length
    }
  })

  const ingresosPorDia = {}
  cortes
    .filter((c) => c.fecha?.startsWith(mesActual))
    .forEach((c) => {
      const dia = c.fecha.slice(8, 10)
      ingresosPorDia[dia] = (ingresosPorDia[dia] || 0) + Number(c.montoCorte)
    })
  const diasConIngreso = Object.entries(ingresosPorDia).sort(([a], [b]) => a.localeCompare(b))
  const maxIngresoDia = Math.max(1, ...diasConIngreso.map(([, valor]) => valor))

  const fechaLegible = hoy.toLocaleDateString('es-CL', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })

  if (cargando) {
    return <CargandoPagina texto="Cargando panel..." />
  }

  if (error) {
    return <ErrorPagina texto={error} />
  }

  return (
    <main className="container py-5">
      <h1 className="h3">El negocio, a tu vista.</h1>
      <p className="text-secondary text-capitalize">{fechaLegible}</p>

      <div className="row row-cols-2 row-cols-md-4 g-3 my-4">
        <div className="col">
          <div className="card bg-dark border-danger text-center h-100">
            <div className="card-body">
              <h2 className="h6">Reservas</h2>
              <p className="h4 fw-bold mb-0">{reservas.length}</p>
              <small className="text-secondary">{completadas} completadas, {pendientes} pendientes</small>
            </div>
          </div>
        </div>
        <div className="col">
          <div className="card bg-dark border-danger text-center h-100">
            <div className="card-body">
              <h2 className="h6">Barberos</h2>
              <p className="h4 fw-bold mb-0">{barberos.length}</p>
            </div>
          </div>
        </div>
        <div className="col">
          <div className="card bg-dark border-danger text-center h-100">
            <div className="card-body">
              <h2 className="h6">Cortes realizados</h2>
              <p className="h4 fw-bold mb-0">{cortes.length}</p>
            </div>
          </div>
        </div>
        <div className="col">
          <div className="card bg-dark border-danger text-center h-100">
            <div className="card-body">
              <h2 className="h6">Ingresos cobrados</h2>
              <p className="h4 fw-bold mb-0">{formatearCLP(ingresosCobrados)}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="row g-4">
        <div className="col-md-7">
          <h2 className="h5 mb-3">Ingresos del mes</h2>
          {diasConIngreso.length === 0 ? (
            <p className="text-secondary">Aún no hay cortes cobrados este mes.</p>
          ) : (
            <div className="d-flex align-items-end gap-2 overflow-x-auto" style={{ height: '140px' }}>
              {diasConIngreso.map(([dia, valor]) => (
                <div key={dia} className="d-flex flex-column align-items-center h-100 justify-content-end" style={{ minWidth: '28px' }}>
                  <div
                    className="w-100 rounded-top"
                    style={{ height: `${(valor / maxIngresoDia) * 100}%`, backgroundColor: 'var(--bs-danger)', minHeight: '4px' }}
                    title={formatearCLP(valor)}
                  />
                  <small className="text-secondary mt-1">{dia}</small>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="col-md-5">
          <h2 className="h5 mb-3">El equipo hoy</h2>
          <div className="d-flex flex-column gap-2">
            {equipoHoy.map((b) => (
              <div key={b.id} className="card bg-dark border-secondary p-2 px-3 flex-row justify-content-between align-items-center">
                <span>{b.nombre}</span>
                <small className="text-secondary">{b.citasHoy} citas, {b.completadasHoy} completadas</small>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="d-flex gap-2 mt-4">
        <Link to="/propietario/reservas" className="btn btn-danger">Gestionar reservas</Link>
      </div>
    </main>
  )
}

export default DashboardPropietario

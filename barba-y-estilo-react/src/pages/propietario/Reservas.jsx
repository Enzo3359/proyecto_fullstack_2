import { useEffect, useState } from 'react'
import { obtenerReservas, HORARIOS } from '../../data/reservas'
import { obtenerBarberos } from '../../data/barberos'
import CargandoPagina from '../../components/CargandoPagina'
import ErrorPagina from '../../components/ErrorPagina'

const ESTADOS = [
  { valor: 'todas', etiqueta: 'Todas' },
  { valor: 'pendientes', etiqueta: 'Pendientes' },
  { valor: 'completadas', etiqueta: 'Completadas' }
]

// 'YYYY-MM-DD' (como se guarda) -> 'DD-MM-YYYY' (como se busca y se muestra).
function aDDMMYYYY(fechaISO) {
  const [anio, mes, dia] = fechaISO.split('-')
  return `${dia}-${mes}-${anio}`
}

function ReservasPropietario() {
  const [barberos, setBarberos] = useState([])
  const [todasLasReservas, setTodasLasReservas] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')
  const [busqueda, setBusqueda] = useState('')
  const [fecha, setFecha] = useState('')
  const [hora, setHora] = useState('')
  const [barberoCorreo, setBarberoCorreo] = useState('')
  const [estado, setEstado] = useState('todas')

  useEffect(() => {
    Promise.all([obtenerBarberos(), obtenerReservas()])
      .then(([b, r]) => { setBarberos(b); setTodasLasReservas(r) })
      .catch((e) => setError(e.message))
      .finally(() => setCargando(false))
  }, [])

  const nombreBarberoFiltrado = barberos.find((b) => b.correo === barberoCorreo)?.nombre

  const reservas = todasLasReservas.filter((r) => {
    if (busqueda && !r.nombre.toLowerCase().includes(busqueda.toLowerCase())) return false
    if (fecha && !aDDMMYYYY(r.fecha).includes(fecha.trim())) return false
    if (hora && r.hora !== hora) return false
    // Por correo, o por nombre si la reserva es de antes de un cambio de correo del barbero.
    if (barberoCorreo && r.barberoCorreo !== barberoCorreo && r.barbero !== nombreBarberoFiltrado) return false
    if (estado === 'completadas' && !r.pagada) return false
    if (estado === 'pendientes' && r.pagada) return false
    return true
  })

  if (cargando) {
    return <CargandoPagina texto="Cargando reservas..." />
  }

  if (error) {
    return <ErrorPagina texto={error} />
  }

  return (
    <main className="container py-5">
      <h1 className="h3">Cada cita, bajo control.</h1>
      <p className="text-secondary mb-4">Organiza el día sin perder el detalle.</p>

      <div className="row g-2 mb-3">
        <div className="col-md-3">
          <label htmlFor="filtro-cliente" className="visually-hidden">Buscar cliente</label>
          <input
            type="text"
            className="form-control"
            id="filtro-cliente"
            placeholder="Buscar cliente"
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
          />
        </div>
        <div className="col-md-3">
          <label htmlFor="filtro-fecha" className="visually-hidden">Fecha</label>
          <input
            type="text"
            className="form-control"
            id="filtro-fecha"
            placeholder="Fecha"
            value={fecha}
            onChange={(e) => setFecha(e.target.value)}
          />
        </div>
        <div className="col-md-3">
          <label htmlFor="filtro-hora" className="visually-hidden">Hora</label>
          <select id="filtro-hora" className="form-select" value={hora} onChange={(e) => setHora(e.target.value)}>
            <option value="">Todas las horas</option>
            {HORARIOS.map((h) => <option key={h} value={h}>{h}</option>)}
          </select>
        </div>
        <div className="col-md-3">
          <label htmlFor="filtro-barbero" className="visually-hidden">Barbero</label>
          <select id="filtro-barbero" className="form-select" value={barberoCorreo} onChange={(e) => setBarberoCorreo(e.target.value)}>
            <option value="">Todos los barberos</option>
            {barberos.map((b) => <option key={b.id} value={b.correo}>{b.nombre}</option>)}
          </select>
        </div>
      </div>

      <div className="d-flex gap-2 mb-3">
        {ESTADOS.map((e) => (
          <button
            key={e.valor}
            type="button"
            className={`btn btn-sm ${estado === e.valor ? 'btn-danger' : 'btn-outline-light'}`}
            onClick={() => setEstado(e.valor)}
          >
            {e.etiqueta}
          </button>
        ))}
      </div>

      <p className="small text-secondary">{reservas.length} reserva{reservas.length === 1 ? '' : 's'}</p>

      <div className="table-responsive">
        <table className="table table-dark table-striped">
          <thead>
            <tr>
              <th>Hora</th>
              <th>Cliente / Servicio</th>
              <th>Barbero</th>
              <th>Fecha</th>
              <th>Estado</th>
            </tr>
          </thead>
          <tbody>
            {reservas.length === 0 ? (
              <tr><td colSpan="5" className="text-center text-secondary">No hay reservas con esos filtros.</td></tr>
            ) : (
              reservas.map((r) => (
                <tr key={r.id}>
                  <td>{r.hora || '-'}</td>
                  <td>{r.nombre}<br /><small className="text-secondary">{r.servicio}</small></td>
                  <td>{r.barbero || '-'}</td>
                  <td>{aDDMMYYYY(r.fecha)}</td>
                  <td>{r.pagada ? <span className="text-success">Hecha</span> : <span className="text-warning">Pendiente</span>}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </main>
  )
}

export default ReservasPropietario

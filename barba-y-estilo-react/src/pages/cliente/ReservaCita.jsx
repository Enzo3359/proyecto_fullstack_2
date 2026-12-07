import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { obtenerServicios } from '../../data/servicios'
import { obtenerBarberos } from '../../data/barberos'
import { crearReserva, HORARIOS } from '../../data/reservas'
import { formatearCLP, fechaLocalISO } from '../../utils/formato'

const DIAS_SEMANA = ['L', 'M', 'X', 'J', 'V', 'S', 'D']
const MESES = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre']

function celdasDelMes(anio, mes) {
  const primerDia = new Date(anio, mes, 1)
  const offset = (primerDia.getDay() + 6) % 7 // lunes=0 ... domingo=6
  const totalDias = new Date(anio, mes + 1, 0).getDate()
  return [...Array(offset).fill(null), ...Array.from({ length: totalDias }, (_, i) => i + 1)]
}

function ReservaCita() {
  const [hoy] = useState(() => new Date())
  const hoyISO = fechaLocalISO(hoy)
  const location = useLocation()

  const [barberos, setBarberos] = useState([])
  const [servicios, setServicios] = useState([])
  const [cargando, setCargando] = useState(true)

  useEffect(() => {
    Promise.all([obtenerBarberos(), obtenerServicios()])
      .then(([b, s]) => { setBarberos(b); setServicios(s) })
      .finally(() => setCargando(false))
  }, [])

  const [barberoCorreo, setBarberoCorreo] = useState(location.state?.barberoCorreo || '')
  const [paso, setPaso] = useState(location.state?.barberoCorreo ? 2 : 1)
  const [servicioId, setServicioId] = useState(location.state?.servicioId || '')
  const [mesVisible, setMesVisible] = useState({ anio: hoy.getFullYear(), mes: hoy.getMonth() })
  const [fecha, setFecha] = useState('')
  const [hora, setHora] = useState('')
  const [nombre, setNombre] = useState('')
  const [telefono, setTelefono] = useState('')
  const [confirmacion, setConfirmacion] = useState('')
  const [enviando, setEnviando] = useState(false)

  const barberoSeleccionado = barberos.find((b) => b.correo === barberoCorreo)
  const servicioSeleccionado = servicios.find((s) => s.id === servicioId)

  function cambiarMes(delta) {
    setMesVisible(({ anio, mes }) => {
      const siguiente = new Date(anio, mes + delta, 1)
      return { anio: siguiente.getFullYear(), mes: siguiente.getMonth() }
    })
  }

  async function manejarConfirmar(e) {
    e.preventDefault()

    if (!nombre || !telefono || !fecha || !hora) {
      alert('Por favor completa tu nombre, teléfono, fecha y hora.')
      return
    }

    setEnviando(true)
    try {
      await crearReserva({
        nombre,
        telefono,
        servicioId: servicioSeleccionado.id,
        fecha,
        hora,
        barberoCorreo: barberoSeleccionado.correo,
        barberoNombre: barberoSeleccionado.nombre
      })

      setConfirmacion(`¡Gracias ${nombre}! Tu reserva fue registrada con éxito.`)
      setPaso(1)
      setBarberoCorreo('')
      setServicioId('')
      setFecha('')
      setHora('')
      setNombre('')
      setTelefono('')
    } catch (error) {
      alert(error.message)
    } finally {
      setEnviando(false)
    }
  }

  const pasos = [
    { numero: 1, etiqueta: 'Barbero', listo: !!barberoCorreo },
    { numero: 2, etiqueta: 'Servicio', listo: !!servicioId },
    { numero: 3, etiqueta: 'Fecha', listo: !!(fecha && hora) }
  ]

  if (cargando) {
    return (
      <main className="container py-5" style={{ maxWidth: '900px' }}>
        <p className="text-secondary">Cargando disponibilidad...</p>
      </main>
    )
  }

  return (
    <main className="container py-5" style={{ maxWidth: '900px' }}>
      <p aria-live="polite" className="text-success">{confirmacion}</p>

      <h1 className="h3 mb-2">Hazle sitio a tu estilo.</h1>
      <p className="text-secondary">Selecciona tu próxima visita.</p>

      <nav className="d-flex gap-3 mb-4 small">
        {pasos.map((p) => (
          <span key={p.numero} className={p.numero === paso ? 'text-danger fw-bold' : 'text-secondary'}>
            {p.listo && p.numero !== paso ? '✓ ' : `${String(p.numero).padStart(2, '0')} `}
            {p.etiqueta}
          </span>
        ))}
      </nav>

      {paso === 1 && (
        <section className="wizard-paso">
          <h2 className="h5 mb-3">Elige tu barbero</h2>
          <div className="row row-cols-2 row-cols-md-3 g-3 mb-4">
            {barberos.map((b) => (
              <div className="col" key={b.id}>
                <button
                  type="button"
                  className={`card h-100 bg-dark text-center p-3 hover-lift w-100 border-0 ${barberoCorreo === b.correo ? 'border border-2 border-danger' : 'border border-secondary'}`}
                  onClick={() => setBarberoCorreo(b.correo)}
                >
                  {b.imagen ? (
                    <img src={b.imagen} alt={b.nombre} className="rounded-circle mx-auto mb-2" style={{ width: '80px', height: '80px', objectFit: 'cover' }} />
                  ) : (
                    <div className="rounded-circle bg-secondary mx-auto mb-2 d-flex align-items-center justify-content-center fs-3" style={{ width: '80px', height: '80px' }}>
                      {b.nombre.charAt(0)}
                    </div>
                  )}
                  <span className="text-white">{b.nombre}</span>
                  <small className="text-secondary">{b.especialidad}</small>
                </button>
              </div>
            ))}
          </div>
          <button type="button" className="btn btn-danger" disabled={!barberoCorreo} onClick={() => setPaso(servicioId ? 3 : 2)}>
            Siguiente
          </button>
        </section>
      )}

      {paso === 2 && (
        <section className="wizard-paso">
          <h2 className="h5 mb-3">Elige el servicio</h2>
          <div className="row row-cols-1 row-cols-md-2 g-3 mb-4">
            {servicios.map((s) => (
              <div className="col" key={s.id}>
                <button
                  type="button"
                  className={`card h-100 bg-dark text-start p-3 hover-lift w-100 ${servicioId === s.id ? 'border border-2 border-danger' : 'border border-secondary'}`}
                  onClick={() => setServicioId(s.id)}
                >
                  <span className="text-white fw-bold">{s.nombre}</span>
                  <span className="text-danger">{formatearCLP(s.precio)}</span>
                  <small className="text-secondary">{s.descripcion}</small>
                </button>
              </div>
            ))}
          </div>
          <div className="d-flex gap-2">
            <button type="button" className="btn btn-outline-light" onClick={() => setPaso(1)}>Atrás</button>
            <button type="button" className="btn btn-danger" disabled={!servicioId} onClick={() => setPaso(3)}>Siguiente</button>
          </div>
        </section>
      )}

      {paso === 3 && (
        <section className="wizard-paso row g-4">
          <div className="col-md-7">
            <h2 className="h5 mb-3">{MESES[mesVisible.mes]} {mesVisible.anio}</h2>
            <div className="d-flex align-items-center justify-content-between mb-2">
              <button type="button" className="btn btn-sm btn-outline-light" onClick={() => cambiarMes(-1)}>‹</button>
              <button type="button" className="btn btn-sm btn-outline-light" onClick={() => cambiarMes(1)}>›</button>
            </div>
            <div className="row row-cols-7 g-1 text-center small mb-1">
              {DIAS_SEMANA.map((d) => <div className="col text-secondary" key={d}>{d}</div>)}
            </div>
            <div className="row row-cols-7 g-1 text-center">
              {celdasDelMes(mesVisible.anio, mesVisible.mes).map((dia, i) => {
                if (!dia) return <div className="col" key={`vacio-${i}`} />
                const fechaCelda = `${mesVisible.anio}-${String(mesVisible.mes + 1).padStart(2, '0')}-${String(dia).padStart(2, '0')}`
                const esPasado = fechaCelda < hoyISO
                return (
                  <div className="col" key={fechaCelda}>
                    <button
                      type="button"
                      disabled={esPasado}
                      className={`btn btn-sm w-100 ${fecha === fechaCelda ? 'btn-danger' : 'btn-outline-secondary'}`}
                      onClick={() => setFecha(fechaCelda)}
                    >
                      {dia}
                    </button>
                  </div>
                )
              })}
            </div>

            {fecha && (
              <>
                <h3 className="h6 mt-4 mb-2">Horas disponibles</h3>
                <div className="d-flex flex-wrap gap-2">
                  {HORARIOS.map((h) => (
                    <button
                      key={h}
                      type="button"
                      className={`btn btn-sm ${hora === h ? 'btn-danger' : 'btn-outline-secondary'}`}
                      onClick={() => setHora(h)}
                    >
                      {h}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>

          <div className="col-md-5">
            <div className="card bg-dark border-secondary p-3">
              <p className="mb-1 fw-bold">{servicioSeleccionado.nombre}</p>
              <p className="small text-secondary mb-1">{barberoSeleccionado.nombre}</p>
              <p className="text-danger fw-bold mb-3">{formatearCLP(servicioSeleccionado.precio)}</p>

              {fecha && hora && (
                <p className="small text-secondary">Reserva el {fecha} a las {hora}</p>
              )}

              <form onSubmit={manejarConfirmar}>
                <div className="mb-2">
                  <label htmlFor="nombre" className="form-label small">Nombre completo</label>
                  <input type="text" className="form-control form-control-sm" id="nombre" value={nombre} onChange={(e) => setNombre(e.target.value)} required />
                </div>
                <div className="mb-3">
                  <label htmlFor="telefono" className="form-label small">Teléfono</label>
                  <input type="tel" className="form-control form-control-sm" id="telefono" value={telefono} onChange={(e) => setTelefono(e.target.value)} required />
                </div>
                <button type="submit" className="btn btn-danger w-100 mb-2" disabled={!fecha || !hora || enviando}>
                  {enviando ? 'Reservando...' : `Confirmar reserva por ${formatearCLP(servicioSeleccionado.precio)}`}
                </button>
              </form>
              <p className="small text-secondary mb-3">Pago en el local. Cancela gratis hasta 1h antes.</p>
              <button type="button" className="btn btn-outline-light btn-sm" onClick={() => setPaso(2)}>Volver a servicios</button>
            </div>
          </div>
        </section>
      )}

      <Link to="/mis-reservas" className="btn btn-outline-light mt-4">Mis Reservas</Link>
    </main>
  )
}

export default ReservaCita

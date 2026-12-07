import { useEffect, useState } from 'react'
import { obtenerReservasDeCliente, eliminarReserva } from '../../data/reservas'

function MisReservas() {
  const [reservas, setReservas] = useState([])
  const [cargando, setCargando] = useState(true)

  useEffect(() => {
    obtenerReservasDeCliente().then(setReservas).finally(() => setCargando(false))
  }, [])

  // La cancelación gratuita está disponible hasta 1h antes de la cita (ver texto en ReservaCita.jsx).
  function faltaMenosDeUnaHora(reserva) {
    const fechaHora = new Date(`${reserva.fecha}T${reserva.hora}:00`)
    return fechaHora.getTime() - Date.now() < 60 * 60 * 1000
  }

  async function cancelar(id) {
    if (!confirm('¿Seguro que quieres cancelar esta reserva?')) return
    try {
      await eliminarReserva(id)
      setReservas(await obtenerReservasDeCliente())
    } catch (error) {
      alert(error.message)
    }
  }

  return (
    <main className="container py-5">
      <h1>Mis Reservas</h1>

      {cargando ? (
        <p className="text-secondary">Cargando tus reservas...</p>
      ) : reservas.length === 0 ? (
        <p className="text-secondary">Todavía no tienes reservas.</p>
      ) : (
        <div className="d-flex flex-column gap-3">
          {reservas.map((reserva) => (
            <div
              key={reserva.id}
              className="card bg-dark border-secondary p-3 d-flex flex-row flex-wrap justify-content-between align-items-center gap-3"
            >
              <span>
                <strong>{reserva.servicio}</strong> con <strong>{reserva.barbero}</strong>
                <br />
                <small className="text-secondary">
                  {reserva.fecha} a las {reserva.hora}, a nombre de {reserva.nombre} ({reserva.telefono})
                </small>
              </span>
              <div className="d-flex align-items-center gap-2">
                <span className={`badge ${reserva.pagada ? 'text-bg-success' : 'text-bg-warning'}`}>
                  {reserva.pagada ? 'Pagada' : 'Pendiente de pago'}
                </span>
                {!reserva.pagada && (
                  faltaMenosDeUnaHora(reserva) ? (
                    <span className="text-secondary small">Ya no se puede cancelar (falta menos de 1h)</span>
                  ) : (
                    <button className="btn btn-outline-danger btn-sm" onClick={() => cancelar(reserva.id)}>
                      Cancelar cita
                    </button>
                  )
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  )
}

export default MisReservas

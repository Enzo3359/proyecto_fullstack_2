import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import fondoHero from '../assets/fondo-hero.jpg'
import { obtenerSesion } from '../data/usuarios'
import { RUTA_POR_ROL } from '../data/roles'
import { obtenerServicios } from '../data/servicios'
import { obtenerResenas } from '../data/resenas'
import ServicioCard from '../components/ServicioCard'
import Reveal from '../components/Reveal'

const NOMBRES_DESTACADOS = ['Corte Fade', 'Barba Completa', 'Mechas Platinadas']

function Home() {
  const sesion = obtenerSesion()
  const esPersonal = sesion?.rol === 'barbero' || sesion?.rol === 'propietario'

  const [servicios, setServicios] = useState([])
  const [resenas, setResenas] = useState([])

  useEffect(() => {
    obtenerServicios().then(setServicios)
    obtenerResenas().then(setResenas)
  }, [])

  const destacados = servicios.filter((s) => NOMBRES_DESTACADOS.includes(s.nombre))
  const ultimaResena = resenas[0]

  return (
    <main>
      <section className="container" style={{ paddingTop: '7rem', paddingBottom: '3rem' }}>
        <div className="row align-items-center g-4 g-lg-5">
          <div className="col-lg-6 hero-animado">
            <h1 className="display-4 fw-bold">Tu estilo.<br />Nuestras reglas.</h1>
            <p className="lead text-secondary">
              Cortes con carácter. Barbas con identidad.<br />
              La barbería de siempre, con la actitud de hoy.
            </p>
            <div className="d-flex gap-2 flex-wrap mb-3">
              {esPersonal ? (
                <Link to={RUTA_POR_ROL[sesion.rol]} className="btn btn-danger btn-lg">Ir a mi panel</Link>
              ) : (
                <>
                  <Link to="/reservar" className="btn btn-danger btn-lg">Reservar</Link>
                  <Link to="/servicios" className="btn btn-outline-light btn-lg">Ver servicios</Link>
                </>
              )}
            </div>
            {resenas.length > 0 && (
              <p className="small text-secondary">
                {'★'.repeat(Math.round(resenas.reduce((acc, r) => acc + r.calificacion, 0) / resenas.length))}{' '}
                {resenas.length} reseña{resenas.length === 1 ? '' : 's'} del barrio
              </p>
            )}
          </div>
          <div className="col-lg-6">
            <img
              src={fondoHero}
              alt="Interior de la barbería"
              className="img-fluid rounded-4 w-100"
              style={{ objectFit: 'cover', maxHeight: '480px' }}
            />
          </div>
        </div>
      </section>

      <section className="container py-5">
        <div className="row g-4 text-center text-md-start">
          <Reveal className="col-md-4">
            <div style={{ borderTop: '2px solid var(--bs-danger)', paddingTop: '0.9rem' }}>
              <h3 className="h5 mb-1">Precisión</h3>
              <p className="text-secondary">Técnica y detalle en cada corte.</p>
            </div>
          </Reveal>
          <Reveal className="col-md-4">
            <div style={{ borderTop: '2px solid var(--bs-danger)', paddingTop: '0.9rem' }}>
              <h3 className="h5 mb-1">Carácter</h3>
              <p className="text-secondary">Un estilo tan propio como tú.</p>
            </div>
          </Reveal>
          <Reveal className="col-md-4">
            <div style={{ borderTop: '2px solid var(--bs-danger)', paddingTop: '0.9rem' }}>
              <h3 className="h5 mb-1">Sin prisas</h3>
              <p className="text-secondary">Tu momento. Tu ritual.</p>
            </div>
          </Reveal>
        </div>
      </section>

      {destacados.length > 0 && (
        <section className="container py-4">
          <h2 className="h3 mb-4">Elige tu ritual.</h2>
          <div className="row row-cols-1 row-cols-md-3 g-4">
            {destacados.map((s) => <ServicioCard key={s.id} servicio={s} />)}
          </div>
        </section>
      )}

      {ultimaResena && (
        <section className="container py-5">
          <div className="row g-4">
            <Reveal className="col-md-6">
              <h2 className="h4 mb-3">El barrio habla.</h2>
              <p className="text-danger mb-1">
                {'★'.repeat(ultimaResena.calificacion)}{'☆'.repeat(5 - ultimaResena.calificacion)}
              </p>
              <p className="fst-italic">«{ultimaResena.comentario}»</p>
              <p className="small text-secondary mb-0">{ultimaResena.nombre}</p>
            </Reveal>
            <Reveal className="col-md-6">
              <div className="card bg-dark border-secondary h-100 p-4">
                <h2 className="h5">Nos vemos en la silla.</h2>
                <p className="text-secondary mb-1">Viña del Mar y Limache, desde 2018.</p>
                <p className="text-secondary mb-3">Lun-Vie 10:00-20:00 · Sáb 10:00-18:00</p>
                <Link to="/conocenos" className="btn btn-danger mt-auto align-self-start">Elegir mi barbero</Link>
              </div>
            </Reveal>
          </div>
        </section>
      )}
    </main>
  )
}

export default Home

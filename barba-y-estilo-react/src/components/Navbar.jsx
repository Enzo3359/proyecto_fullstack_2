import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { obtenerSesion, cerrarSesion } from '../data/usuarios'
import logo from '../assets/logo.png'

function Navbar() {
  const location = useLocation()
  const navigate = useNavigate()

  // Se vuelve a leer en cada cambio de ruta (login, logout y registro siempre
  // navegan a otra página), así el menú refleja la sesión real, no la URL actual.
  const sesion = obtenerSesion()
  const esBarbero = sesion?.rol === 'barbero'
  const esPropietario = sesion?.rol === 'propietario'
  const esCliente = sesion?.rol === 'cliente'
  const esHome = location.pathname === '/'

  const [tema, setTema] = useState(() => localStorage.getItem('temaBarberia') || 'dark')

  useEffect(() => {
    document.documentElement.setAttribute('data-bs-theme', tema)
    localStorage.setItem('temaBarberia', tema)
  }, [tema])

  function alternarTema() {
    setTema((actual) => (actual === 'dark' ? 'light' : 'dark'))
  }

  function manejarCerrarSesion() {
    cerrarSesion()
    navigate('/login')
  }

  // En Inicio el navbar flota sobre la foto y siempre es oscuro/traslúcido,
  // sin importar el tema — en el resto de páginas depende del modo claro/oscuro.
  const claseNavbarOscuro = esHome || tema === 'dark'

  const ROL_LEGIBLE = { cliente: 'Cliente', barbero: 'Barbero', propietario: 'Propietario' }

  return (
    <nav
      className={`navbar navbar-expand-lg ${claseNavbarOscuro ? 'navbar-dark' : 'navbar-light'} ${esHome ? 'w-100 position-absolute top-0 start-0' : ''}`}
      style={{
        backgroundColor: esHome ? 'rgba(11, 12, 12, 0.55)' : 'var(--bs-dark)',
        backdropFilter: esHome ? 'blur(4px)' : undefined,
        zIndex: esHome ? 10 : undefined,
        borderBottom: !esHome ? '1px solid var(--bs-border-color)' : undefined
      }}
    >
      <div className="container">
        <Link className="navbar-brand" to="/">
          <img src={logo} alt="Barba y Estilo" height="40" />
        </Link>

        {sesion && (
          <span className="small text-danger me-3 d-none d-md-inline-block">
            <span className="text-danger" aria-hidden="true">●</span> {ROL_LEGIBLE[sesion.rol]}
          </span>
        )}

        <button
          type="button"
          className="btn btn-sm rounded-circle border ms-auto me-2"
          style={{ width: '36px', height: '36px' }}
          onClick={alternarTema}
          aria-label="Cambiar modo claro/oscuro"
        >
          {tema === 'dark' ? '☀️' : '🌙'}
        </button>

        {sesion && (
          <button
            type="button"
            className="btn btn-sm rounded-circle border me-2"
            style={{ width: '36px', height: '36px' }}
            onClick={manejarCerrarSesion}
            title="Cerrar sesión"
            aria-label="Cerrar sesión"
          >
            🚪
          </button>
        )}

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarMenu"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarMenu">
          <ul className="navbar-nav ms-auto">
            {esBarbero && (
              <>
                <li className="nav-item"><Link className="nav-link" to="/barbero">Resumen</Link></li>
                <li className="nav-item"><Link className="nav-link" to="/barbero/cortes">Cortes</Link></li>
                <li className="nav-item"><Link className="nav-link" to="/barbero/perfil">Perfil</Link></li>
              </>
            )}

            {esPropietario && (
              <>
                <li className="nav-item"><Link className="nav-link" to="/propietario">Resumen General</Link></li>
                <li className="nav-item"><Link className="nav-link" to="/propietario/agregar-barbero">Agregar Barbero</Link></li>
                <li className="nav-item"><Link className="nav-link" to="/propietario/reservas">Reservas</Link></li>
                <li className="nav-item"><Link className="nav-link" to="/propietario/ingresos">Ingresos</Link></li>
                <li className="nav-item"><Link className="nav-link" to="/propietario/perfil">Perfil</Link></li>
              </>
            )}

            {esCliente && (
              <>
                <li className="nav-item"><Link className="nav-link" to="/servicios">Servicios</Link></li>
                <li className="nav-item"><Link className="nav-link" to="/mis-reservas">Mis reservas</Link></li>
                <li className="nav-item"><Link className="nav-link" to="/conocenos">Conócenos</Link></li>
                <li className="nav-item"><Link className="nav-link" to="/resenas">Reseñas</Link></li>
              </>
            )}

            {!sesion && (
              <>
                <li className="nav-item"><Link className="nav-link" to="/servicios">Servicios</Link></li>
                <li className="nav-item"><Link className="nav-link" to="/reservar">Reservar Cita</Link></li>
                <li className="nav-item"><Link className="nav-link" to="/conocenos">Conócenos</Link></li>
                <li className="nav-item"><Link className="nav-link" to="/resenas">Reseñas</Link></li>
                <li className="nav-item"><Link className="nav-link" to="/contactos">Contactos</Link></li>
                <li className="nav-item"><Link className="nav-link" to="/login">Iniciar sesión</Link></li>
                <li className="nav-item"><Link className="nav-link" to="/register">Registrarse</Link></li>
              </>
            )}
          </ul>
        </div>
      </div>
    </nav>
  )
}

export default Navbar

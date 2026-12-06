import { Navigate, useLocation } from 'react-router-dom'
import { obtenerSesion } from '../data/usuarios'
import { RUTA_POR_ROL } from '../data/roles'

function RequireAuth({ children, rolesPermitidos }) {
  const sesion = obtenerSesion()
  const location = useLocation()

  if (!sesion) {
    return <Navigate to="/login" state={{ from: location.pathname }} replace />
  }

  // Sesión válida pero rol equivocado para esta ruta (ej. un cliente entrando a /propietario):
  // se manda a su propio panel en vez de cerrarle la sesión.
  if (rolesPermitidos && !rolesPermitidos.includes(sesion.rol)) {
    return <Navigate to={RUTA_POR_ROL[sesion.rol] || '/'} replace />
  }

  return children
}

export default RequireAuth

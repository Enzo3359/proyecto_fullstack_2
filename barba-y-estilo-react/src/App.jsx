import { Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import RequireAuth from './components/RequireAuth'

import Home from './pages/Home'
import NotFound from './pages/NotFound'
import Login from './pages/cuenta/Login'
import Register from './pages/cuenta/Register'
import ForgotPassword from './pages/cuenta/ForgotPassword'
import ResetPassword from './pages/cuenta/ResetPassword'
import Catalogo from './pages/cliente/Catalogo'
import ReservaCita from './pages/cliente/ReservaCita'
import MisReservas from './pages/cliente/MisReservas'
import Resenas from './pages/cliente/Resenas'
import Contactos from './pages/cliente/Contactos'
import Conocenos from './pages/cliente/Conocenos'
import DashboardBarbero from './pages/barbero/Dashboard'
import Cortes from './pages/barbero/Cortes'
import PerfilBarbero from './pages/barbero/Perfil'
import EditarPerfilBarbero from './pages/barbero/EditarPerfil'
import DashboardPropietario from './pages/propietario/Dashboard'
import AgregarBarbero from './pages/propietario/AgregarBarbero'
import ReservasPropietario from './pages/propietario/Reservas'
import Ingresos from './pages/propietario/Ingresos'
import PerfilPropietario from './pages/propietario/Perfil'
import EditarPerfilPropietario from './pages/propietario/EditarPerfil'

function App() {
  const location = useLocation()

  return (
    <div className="d-flex flex-column min-vh-100">
      <Navbar />

      <div key={location.pathname} className="page-fade flex-grow-1 d-flex flex-column">
      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/restablecer-contrasena" element={<ResetPassword />} />

        <Route path="/servicios" element={<Catalogo />} />
        <Route path="/reservar" element={<RequireAuth rolesPermitidos={['cliente']}><ReservaCita /></RequireAuth>} />
        <Route path="/mis-reservas" element={<RequireAuth rolesPermitidos={['cliente']}><MisReservas /></RequireAuth>} />
        <Route path="/resenas" element={<Resenas />} />
        <Route path="/contactos" element={<Contactos />} />
        <Route path="/conocenos" element={<Conocenos />} />

        <Route path="/barbero" element={<RequireAuth rolesPermitidos={['barbero']}><DashboardBarbero /></RequireAuth>} />
        <Route path="/barbero/cortes" element={<RequireAuth rolesPermitidos={['barbero']}><Cortes /></RequireAuth>} />
        <Route path="/barbero/perfil" element={<RequireAuth rolesPermitidos={['barbero']}><PerfilBarbero /></RequireAuth>} />
        <Route path="/barbero/perfil/editar" element={<RequireAuth rolesPermitidos={['barbero']}><EditarPerfilBarbero /></RequireAuth>} />

        <Route path="/propietario" element={<RequireAuth rolesPermitidos={['propietario']}><DashboardPropietario /></RequireAuth>} />
        <Route path="/propietario/agregar-barbero" element={<RequireAuth rolesPermitidos={['propietario']}><AgregarBarbero /></RequireAuth>} />
        <Route path="/propietario/reservas" element={<RequireAuth rolesPermitidos={['propietario']}><ReservasPropietario /></RequireAuth>} />
        <Route path="/propietario/ingresos" element={<RequireAuth rolesPermitidos={['propietario']}><Ingresos /></RequireAuth>} />
        <Route path="/propietario/perfil" element={<RequireAuth rolesPermitidos={['propietario']}><PerfilPropietario /></RequireAuth>} />
        <Route path="/propietario/perfil/editar" element={<RequireAuth rolesPermitidos={['propietario']}><EditarPerfilPropietario /></RequireAuth>} />

        <Route path="*" element={<NotFound />} />
      </Routes>
      </div>

      <Footer />
    </div>
  )
}

export default App

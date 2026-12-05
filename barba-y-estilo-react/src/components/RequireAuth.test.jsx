import { describe, it, expect, beforeEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter, Routes, Route } from 'react-router-dom'
import RequireAuth from './RequireAuth'

function renderizarConRuta(rutaInicial, rolesPermitidos) {
  render(
    <MemoryRouter initialEntries={[rutaInicial]}>
      <Routes>
        <Route
          path="/privado"
          element={
            <RequireAuth rolesPermitidos={rolesPermitidos}>
              <p>Contenido privado</p>
            </RequireAuth>
          }
        />
        <Route path="/login" element={<p>Página de Login</p>} />
        <Route path="/servicios" element={<p>Panel de Cliente</p>} />
      </Routes>
    </MemoryRouter>
  )
}

describe('<RequireAuth />', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('redirige a /login cuando no hay una sesión activa', () => {
    renderizarConRuta('/privado')

    expect(screen.getByText('Página de Login')).toBeInTheDocument()
    expect(screen.queryByText('Contenido privado')).not.toBeInTheDocument()
  })

  it('muestra el contenido protegido cuando sí hay una sesión activa', () => {
    localStorage.setItem('sesionActual', JSON.stringify({ correo: 'ana@gmail.com', rol: 'cliente' }))

    renderizarConRuta('/privado')

    expect(screen.getByText('Contenido privado')).toBeInTheDocument()
  })

  it('redirige a su propio panel cuando el rol de la sesión no está permitido en esta ruta', () => {
    localStorage.setItem('sesionActual', JSON.stringify({ correo: 'ana@gmail.com', rol: 'cliente' }))

    renderizarConRuta('/privado', ['propietario'])

    expect(screen.getByText('Panel de Cliente')).toBeInTheDocument()
    expect(screen.queryByText('Contenido privado')).not.toBeInTheDocument()
  })

  it('muestra el contenido cuando el rol de la sesión sí está permitido', () => {
    localStorage.setItem('sesionActual', JSON.stringify({ correo: 'duena@adminbarbayestilo.com', rol: 'propietario' }))

    renderizarConRuta('/privado', ['propietario'])

    expect(screen.getByText('Contenido privado')).toBeInTheDocument()
  })
})

import { describe, it, expect, beforeEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import Navbar from './Navbar'

describe('<Navbar />', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('muestra los links del panel de Barbero cuando hay una sesión de barbero activa, sin importar la página', () => {
    localStorage.setItem('sesionActual', JSON.stringify({ correo: 'dylan@barbayestilo.com', nombre: 'Dylan', rol: 'barbero' }))

    render(
      <MemoryRouter initialEntries={['/']}>
        <Navbar />
      </MemoryRouter>
    )

    expect(screen.getByText('Cortes')).toBeInTheDocument()
    expect(screen.getByLabelText('Cerrar sesión')).toBeInTheDocument()
    expect(screen.queryByText('Reservar Cita')).not.toBeInTheDocument()
  })

  it('no muestra "Iniciar sesión" ni "Registrarse" cuando hay un Cliente con sesión activa', () => {
    localStorage.setItem('sesionActual', JSON.stringify({ correo: 'cliente@gmail.com', nombre: 'Juan', rol: 'cliente' }))

    render(
      <MemoryRouter initialEntries={['/']}>
        <Navbar />
      </MemoryRouter>
    )

    expect(screen.getByText('Mis reservas')).toBeInTheDocument()
    expect(screen.getByLabelText('Cerrar sesión')).toBeInTheDocument()
    expect(screen.queryByText('Iniciar sesión')).not.toBeInTheDocument()
    expect(screen.queryByText('Registrarse')).not.toBeInTheDocument()
  })

  it('muestra los links públicos de Cliente cuando no hay sesión activa', () => {
    render(
      <MemoryRouter initialEntries={['/servicios']}>
        <Navbar />
      </MemoryRouter>
    )

    expect(screen.getByText('Reservar Cita')).toBeInTheDocument()
    expect(screen.getByText('Iniciar sesión')).toBeInTheDocument()
  })
})

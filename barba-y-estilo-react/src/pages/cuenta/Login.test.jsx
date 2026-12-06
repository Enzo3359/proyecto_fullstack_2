import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import Login from './Login'

// Se mockea la capa de API (no el backend real) para que el test sea rápido
// y no dependa de que ms-usuarios esté corriendo.
vi.mock('../../api/usuarios', () => ({
  iniciarSesion: vi.fn()
}))

import { iniciarSesion } from '../../api/usuarios'

describe('<Login />', () => {
  beforeEach(() => {
    localStorage.clear()
    vi.clearAllMocks()
  })

  it('muestra "Contraseña incorrecta." al enviar el formulario con la clave equivocada', async () => {
    iniciarSesion.mockRejectedValueOnce(new Error('Contraseña incorrecta.'))

    const usuario = userEvent.setup()

    render(
      <MemoryRouter>
        <Login />
      </MemoryRouter>
    )

    await usuario.type(screen.getByLabelText(/Correo Electrónico/i), 'ana@gmail.com')
    await usuario.type(screen.getByLabelText(/Contraseña/i), 'clave-equivocada')
    await usuario.click(screen.getByRole('button', { name: /Iniciar sesión/i }))

    expect(await screen.findByText('Contraseña incorrecta.')).toBeInTheDocument()
  })
})

import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Resenas from './Resenas'

// Se mockea la capa de API (no el backend real) para que el test sea rápido
// y no dependa de que ms-reservas esté corriendo. El arreglo simula la tabla real:
// lo que crearResena() agrega, listarResenas() luego lo devuelve.
let resenasGuardadas = []

vi.mock('../../api/reservas', () => ({
  listarResenas: vi.fn(() => Promise.resolve(resenasGuardadas)),
  crearResena: vi.fn((resena) => {
    const nueva = { id: resenasGuardadas.length + 1, fecha: '2026-01-01', clienteCorreo: null, ...resena }
    resenasGuardadas = [nueva, ...resenasGuardadas]
    return Promise.resolve(nueva)
  })
}))

describe('<Resenas />', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    resenasGuardadas = []
  })

  it('agrega la reseña nueva a la lista al enviar el formulario', async () => {
    const usuario = userEvent.setup()

    render(<Resenas />)

    await usuario.type(await screen.findByLabelText(/Tu Nombre/i), 'Carlos Silva')
    await usuario.type(screen.getByLabelText(/Tu opinión/i), 'Comentario de prueba único')
    await usuario.click(screen.getByRole('button', { name: /Publicar reseña/i }))

    expect(await screen.findByText('"Comentario de prueba único"')).toBeInTheDocument()
  })
})

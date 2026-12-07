// Llamadas reales a ms-reservas: servicios, reservas, reseñas y cortes.
import { solicitar } from './client'

const BASE_URL = import.meta.env.VITE_MS_RESERVAS_URL || 'http://localhost:8092'

export function listarServicios(categoria) {
    const query = categoria ? `?categoria=${encodeURIComponent(categoria)}` : ''
    return solicitar(BASE_URL, `/api/v1/servicios${query}`, { autenticado: false })
}

export function crearReserva({ nombre, telefono, servicioId, fecha, hora, barberoCorreo, barberoNombre }) {
    return solicitar(BASE_URL, '/api/v1/reservas', {
        method: 'POST',
        body: { nombre, telefono, servicioId, fecha, hora, barberoCorreo, barberoNombre }
    })
}

export function listarMisReservas() {
    return solicitar(BASE_URL, '/api/v1/reservas/mias')
}

export function listarAgendaBarbero() {
    return solicitar(BASE_URL, '/api/v1/reservas/agenda')
}

export function listarTodasLasReservas() {
    return solicitar(BASE_URL, '/api/v1/reservas')
}

export function marcarReservaComoPagada(id, importe) {
    return solicitar(BASE_URL, `/api/v1/reservas/${id}/pagar`, {
        method: 'PUT',
        body: { importe }
    })
}

export function eliminarReserva(id) {
    return solicitar(BASE_URL, `/api/v1/reservas/${id}`, { method: 'DELETE' })
}

export function listarResenas() {
    return solicitar(BASE_URL, '/api/v1/resenas', { autenticado: false })
}

// Pública (no requiere sesión), pero si hay una sesión de cliente activa igual se manda el
// token: así el backend puede asociar clienteCorreo a la reseña cuando corresponda.
export function crearResena({ nombre, calificacion, comentario }) {
    return solicitar(BASE_URL, '/api/v1/resenas', {
        method: 'POST',
        body: { nombre, calificacion: Number(calificacion), comentario }
    })
}

export function crearCorte({ cliente, servicio, barberoNombre, fecha, montoCorte }) {
    return solicitar(BASE_URL, '/api/v1/cortes', {
        method: 'POST',
        body: { cliente, servicio, barberoNombre, fecha, montoCorte }
    })
}

export function listarMisCortes() {
    return solicitar(BASE_URL, '/api/v1/cortes/mios')
}

export function listarTodosLosCortes() {
    return solicitar(BASE_URL, '/api/v1/cortes')
}

export function eliminarCorte(id) {
    return solicitar(BASE_URL, `/api/v1/cortes/${id}`, { method: 'DELETE' })
}

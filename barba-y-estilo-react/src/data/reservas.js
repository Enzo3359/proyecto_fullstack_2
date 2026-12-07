import * as apiReservas from '../api/reservas';

export const HORARIOS = ['10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00'];

// El backend devuelve servicioNombre/barberoNombre; las pantallas ya existentes
// leen reserva.servicio / reserva.barbero, así que se traducen acá en un solo lugar.
function normalizar(reserva) {
    return {
        ...reserva,
        servicio: reserva.servicioNombre,
        barbero: reserva.barberoNombre
    };
}

export async function crearReserva({ nombre, telefono, servicioId, fecha, hora, barberoCorreo, barberoNombre }) {
    const reserva = await apiReservas.crearReserva({ nombre, telefono, servicioId, fecha, hora, barberoCorreo, barberoNombre });
    return normalizar(reserva);
}

export async function obtenerReservasDeCliente() {
    const reservas = await apiReservas.listarMisReservas();
    return reservas.map(normalizar);
}

export async function obtenerAgendaDeBarbero() {
    const reservas = await apiReservas.listarAgendaBarbero();
    return reservas.map(normalizar);
}

export async function obtenerReservas() {
    const reservas = await apiReservas.listarTodasLasReservas();
    return reservas.map(normalizar);
}

// Solo BARBERO puede marcar una reserva como pagada (lo exige SecurityConfig en ms-reservas);
// se usa desde pages/barbero/Cortes.jsx, nunca desde pantallas de cliente.
export async function marcarReservaComoPagada(id, importe) {
    const reserva = await apiReservas.marcarReservaComoPagada(id, importe);
    return normalizar(reserva);
}

export function eliminarReserva(id) {
    return apiReservas.eliminarReserva(id);
}

import * as apiReservas from '../api/reservas';

// El backend identifica al barbero por su correo autenticado (JWT), no por parámetro.
function normalizar(corte) {
    return { ...corte, barbero: corte.barberoNombre };
}

// Solo BARBERO puede crear/eliminar cortes (lo exige SecurityConfig en ms-reservas);
// se usa desde pages/barbero/Cortes.jsx, nunca desde pantallas de cliente.
export async function crearCorte({ cliente, servicio, barberoNombre, fecha, montoCorte }) {
    const corte = await apiReservas.crearCorte({ cliente, servicio, barberoNombre, fecha, montoCorte: Number(montoCorte) });
    return normalizar(corte);
}

export async function obtenerMisCortes() {
    const cortes = await apiReservas.listarMisCortes();
    return cortes.map(normalizar);
}

export async function obtenerCortes() {
    const cortes = await apiReservas.listarTodosLosCortes();
    return cortes.map(normalizar);
}

// Solo BARBERO (sus propios cortes) o PROPIETARIO (lo exige SecurityConfig en ms-reservas).
export function eliminarCorte(id) {
    return apiReservas.eliminarCorte(id);
}

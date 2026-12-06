import * as apiReservas from '../api/reservas';

// El backend identifica al barbero por su correo autenticado (JWT), no por parámetro.
function normalizar(corte) {
    return { ...corte, barbero: corte.barberoNombre };
}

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

export function eliminarCorte(id) {
    return apiReservas.eliminarCorte(id);
}

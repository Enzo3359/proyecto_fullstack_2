import * as apiReservas from '../api/reservas';

// imagenUrl -> imagen: nombre de campo que ya usan ServicioCard y las páginas de servicios.
function normalizar(servicio) {
    return { ...servicio, imagen: servicio.imagenUrl };
}

export async function obtenerServicios(categoria) {
    const servicios = await apiReservas.listarServicios(categoria);
    return servicios.map(normalizar);
}

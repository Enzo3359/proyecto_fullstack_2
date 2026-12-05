import * as apiReservas from '../api/reservas';

// Reseñas de ejemplo para que el sitio no se vea vacío antes de tener reseñas reales.
// Van al final de la lista, después de las reales (más nuevas primero).
export const RESENAS_SEMILLA = [
    { id: 'seed-1', nombre: 'Enzo Moraga', calificacion: 5, comentario: 'Excelente atención, el mejor corte que me han hecho en años. Muy profesionales y puntuales.' },
    { id: 'seed-2', nombre: 'Martin Roa', calificacion: 5, comentario: 'Me encantó el ambiente del local y el resultado del fade quedó espectacular. Sin duda vuelvo.' },
    { id: 'seed-3', nombre: 'Ciro Huentelican', calificacion: 4, comentario: 'Buen servicio en general, aunque tuve que esperar un poco más de lo esperado. El corte quedó bien igual.' },
    { id: 'seed-4', nombre: 'Agustin Opazo', calificacion: 5, comentario: 'Llevo años viniendo a esta barbería y nunca me han decepcionado. Recomendado 100%.' },
];

export function crearResena({ nombre, calificacion, comentario }) {
    return apiReservas.crearResena({ nombre, calificacion, comentario });
}

// El backend ya devuelve las reales ordenadas de más nueva a más antigua;
// las de ejemplo van al final, para que Home y la página de Reseñas muestren siempre la misma lista.
export async function obtenerResenas() {
    const reales = await apiReservas.listarResenas();
    return reales.concat(RESENAS_SEMILLA);
}

import * as apiUsuarios from '../api/usuarios'
import dylanFoto from '../assets/barberos/dylan.jpg'
import enzoFoto from '../assets/barberos/enzo.jpg'
import arletteFoto from '../assets/barberos/arlette.jpg'

// El backend no guarda foto de perfil todavía (no hay funcionalidad de subir imagen);
// estas son las fotos reales del equipo original, mantenidas acá como caso especial.
const FOTOS_POR_CORREO = {
    'dylan@barbayestilo.com': dylanFoto,
    'enzo@barbayestilo.com': enzoFoto,
    'arlette@barbayestilo.com': arletteFoto
}

// Listado público del equipo (Conócenos, selector de "Reservar Cita").
export async function obtenerBarberos() {
    const barberos = await apiUsuarios.listarBarberos()
    return barberos.map((b) => ({
        ...b,
        id: b.correo,
        imagen: FOTOS_POR_CORREO[b.correo.toLowerCase()] || null
    }))
}

// Perfil propio del barbero autenticado.
export function obtenerMiPerfil() {
    return apiUsuarios.obtenerMiPerfil()
}

export function actualizarMiPerfil(cambios) {
    return apiUsuarios.actualizarMiPerfil(cambios)
}

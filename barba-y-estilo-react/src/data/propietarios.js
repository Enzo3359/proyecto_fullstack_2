import * as apiUsuarios from '../api/usuarios'

// Perfil propio del propietario autenticado.
export function obtenerMiPerfil() {
    return apiUsuarios.obtenerMiPerfil()
}

export function actualizarMiPerfil(cambios) {
    return apiUsuarios.actualizarMiPerfil(cambios)
}

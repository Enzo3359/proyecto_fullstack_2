// Llamadas reales a ms-usuarios: autenticación, perfil propio y listado público de barberos.
import { solicitar } from './client'

const BASE_URL = import.meta.env.VITE_MS_USUARIOS_URL || 'http://localhost:8091'

export function registrar({ nombre, correo, contrasena }) {
    return solicitar(BASE_URL, '/api/v1/autenticacion/registro', {
        method: 'POST',
        body: { nombre, correo, contrasena },
        autenticado: false
    })
}

export function iniciarSesion({ correo, contrasena }) {
    return solicitar(BASE_URL, '/api/v1/autenticacion/iniciar-sesion', {
        method: 'POST',
        body: { correo, contrasena },
        autenticado: false
    })
}

export function recuperarContrasena({ correo }) {
    return solicitar(BASE_URL, '/api/v1/autenticacion/recuperar-contrasena', {
        method: 'POST',
        body: { correo },
        autenticado: false
    })
}

export function restablecerContrasena({ token, nuevaContrasena }) {
    return solicitar(BASE_URL, '/api/v1/autenticacion/restablecer-contrasena', {
        method: 'POST',
        body: { token, contrasenaNueva: nuevaContrasena },
        autenticado: false
    })
}

export function obtenerMiPerfil() {
    return solicitar(BASE_URL, '/api/v1/usuarios/perfil')
}

export function actualizarMiPerfil({ nombre, telefono, especialidad, descripcion }) {
    return solicitar(BASE_URL, '/api/v1/usuarios/perfil', {
        method: 'PUT',
        body: { nombre, telefono, especialidad, descripcion }
    })
}

export function cambiarContrasena({ contrasenaActual, contrasenaNueva }) {
    return solicitar(BASE_URL, '/api/v1/usuarios/perfil/contrasena', {
        method: 'POST',
        body: { contrasenaActual, contrasenaNueva }
    })
}

// Listado público del equipo (Conócenos, selector de "Reservar Cita"): no requiere sesión.
export function listarBarberos() {
    return solicitar(BASE_URL, '/api/v1/barberos', { autenticado: false })
}

// Solo la propietaria autenticada puede crear cuentas de barbero (lo exige el backend).
export function crearBarbero({ nombre, correo, contrasena }) {
    return solicitar(BASE_URL, '/api/v1/usuarios/barberos', {
        method: 'POST',
        body: { nombre, correo, contrasena }
    })
}

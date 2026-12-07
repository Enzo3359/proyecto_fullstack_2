import * as apiUsuarios from '../api/usuarios';

// rol llega del backend en mayúsculas (el enum Rol de Java: "CLIENTE", "BARBERO", "PROPIETARIO");
// el resto del frontend compara siempre contra minúsculas (ver data/roles.js), así que se
// normaliza acá, en el único lugar donde entra el dato.
function normalizarRespuesta({ token, nombre, correo, rol }) {
    return { token, nombre, correo, rol: rol.toLowerCase() };
}

export async function registrarUsuario({ nombre, correo, contrasena }) {
    const respuesta = await apiUsuarios.registrar({ nombre, correo, contrasena });
    return normalizarRespuesta(respuesta);
}

export async function iniciarSesion({ correo, contrasena }) {
    const respuesta = await apiUsuarios.iniciarSesion({ correo, contrasena });
    return normalizarRespuesta(respuesta);
}

export function recuperarContrasena({ correo }) {
    return apiUsuarios.recuperarContrasena({ correo });
}

export function cambiarContrasena({ contrasenaActual, contrasenaNueva }) {
    return apiUsuarios.cambiarContrasena({ contrasenaActual, contrasenaNueva });
}

export function restablecerContrasena({ token, nuevaContrasena }) {
    return apiUsuarios.restablecerContrasena({ token, nuevaContrasena });
}

export async function crearCuentaBarbero({ nombre, correo, contrasena }) {
    const respuesta = await apiUsuarios.crearBarbero({ nombre, correo, contrasena });
    return { ...respuesta, rol: respuesta.rol.toLowerCase() };
}

const CLAVE_SESION = 'sesionActual';

export function guardarSesion(usuario) {
    const sesion = { correo: usuario.correo, nombre: usuario.nombre, rol: usuario.rol, token: usuario.token };
    localStorage.setItem(CLAVE_SESION, JSON.stringify(sesion));
}

export function obtenerSesion() {
    const datos = localStorage.getItem(CLAVE_SESION);
    return datos ? JSON.parse(datos) : null;
}

export function cerrarSesion() {
    localStorage.removeItem(CLAVE_SESION);
}

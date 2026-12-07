// Wrapper delgado sobre fetch: arma la URL, agrega el token si hay sesión,
// y convierte una respuesta no-OK en un Error con el mensaje que manda el backend.
//
// Lee la sesión directamente de localStorage (en vez de importar data/usuarios.js)
// para que la dependencia vaya en un solo sentido: data/ usa api/, no al revés.
const CLAVE_SESION = 'sesionActual'

function obtenerToken() {
    const datos = localStorage.getItem(CLAVE_SESION)
    return datos ? JSON.parse(datos).token : null
}

export async function solicitar(baseUrl, ruta, { method = 'GET', body, autenticado = true } = {}) {
    const headers = { 'Content-Type': 'application/json' }

    if (autenticado) {
        const token = obtenerToken()
        if (token) headers.Authorization = `Bearer ${token}`
    }

    let respuesta
    try {
        respuesta = await fetch(`${baseUrl}${ruta}`, {
            method,
            headers,
            body: body ? JSON.stringify(body) : undefined
        })
    } catch {
        throw new Error('No se pudo conectar con el servidor. Revisa tu conexión e intenta de nuevo.')
    }

    if (respuesta.status === 204) return null

    const datos = await respuesta.json().catch(() => null)

    if (!respuesta.ok) {
        const mensaje = datos?.mensaje || Object.values(datos || {})[0] || 'Ocurrió un error inesperado.'
        throw new Error(mensaje)
    }

    return datos
}

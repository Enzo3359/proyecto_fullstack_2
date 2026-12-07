export function formatearCLP(numero) {
  return '$' + Number(numero).toLocaleString('es-CL')
}

// Da la fecha de HOY en YYYY-MM-DD según la hora local del navegador.
// No usar Date.toISOString() para esto: convierte a UTC, así que de noche en Chile
// (UTC-3/-4) ya cae en el día siguiente y "hoy" queda mal calculado.
export function fechaLocalISO(fecha = new Date()) {
  const anio = fecha.getFullYear()
  const mes = String(fecha.getMonth() + 1).padStart(2, '0')
  const dia = String(fecha.getDate()).padStart(2, '0')
  return `${anio}-${mes}-${dia}`
}

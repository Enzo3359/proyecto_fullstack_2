function ErrorPagina({ texto = 'Ocurrió un error inesperado.' }) {
  return <main className="container py-5"><p className="text-danger">{texto}</p></main>
}

export default ErrorPagina

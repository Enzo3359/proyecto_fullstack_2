import { Link } from 'react-router-dom'

function NotFound() {
  return (
    <main className="container py-5 text-center">
      <h1 className="h3">Página no encontrada</h1>
      <p className="text-secondary">La página que buscas no existe o fue movida.</p>
      <Link to="/" className="btn btn-danger">Volver al inicio</Link>
    </main>
  )
}

export default NotFound

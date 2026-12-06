import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer className="bg-dark text-white py-5 mt-auto border-top" style={{ borderColor: 'var(--bs-border-color)' }}>
      <div className="container">
        <div className="row g-4">
          <div className="col-md-6">
            <p className="font-display h4 text-danger mb-1">Barba y Estilo</p>
            <p className="small text-secondary mb-0">Barbería urbana desde 2018</p>
          </div>
          <div className="col-md-6 text-md-end">
            <nav className="d-flex gap-3 justify-content-md-end mb-2 flex-wrap">
              <Link to="/conocenos" className="link-light link-underline-opacity-0">Conócenos</Link>
              <Link to="/contactos" className="link-light link-underline-opacity-0">Contactos</Link>
              <Link to="/resenas" className="link-light link-underline-opacity-0">Reseñas</Link>
            </nav>
            <p className="small text-secondary mb-0">Viña del Mar y Limache</p>
            <p className="small text-secondary mb-0">&copy; 2026 Barba y Estilo</p>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer

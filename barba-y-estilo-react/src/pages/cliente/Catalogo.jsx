import { useEffect, useState } from 'react'
import ServicioCard from '../../components/ServicioCard'
import { obtenerServicios } from '../../data/servicios'

const CATEGORIAS = ['Todos', 'Cortes', 'Barba', 'Tintes']

function Catalogo() {
  const [categoria, setCategoria] = useState('Todos')
  const [servicios, setServicios] = useState([])
  const [cargando, setCargando] = useState(true)

  useEffect(() => {
    obtenerServicios().then(setServicios).finally(() => setCargando(false))
  }, [])

  const visibles = categoria === 'Todos'
    ? servicios
    : servicios.filter((s) => s.categoria === categoria)

  return (
    <main className="container py-5">
      <h1 className="h3">Precisión. Sin atajos.</h1>
      <p className="text-secondary mb-4">Manos expertas. Precios claros. Buen rollo.</p>

      <div className="d-flex gap-2 flex-wrap mb-4">
        {CATEGORIAS.map((c) => (
          <button
            key={c}
            type="button"
            className={`btn btn-sm ${categoria === c ? 'btn-danger' : 'btn-outline-light'}`}
            onClick={() => setCategoria(c)}
          >
            {c}
          </button>
        ))}
      </div>

      {cargando ? (
        <p className="text-secondary">Cargando servicios...</p>
      ) : (
        <div className="row row-cols-1 row-cols-md-3 g-4">
          {visibles.map((servicio) => (
            <ServicioCard key={servicio.id} servicio={servicio} />
          ))}
        </div>
      )}
    </main>
  )
}

export default Catalogo

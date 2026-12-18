import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="text-center py-5">
      <i className="bi bi-water display-1 text-success" />
      <h1 className="mt-3">404</h1>
      <p>L'onda ha portato via questa pagina.</p>
      <Link to="/" className="btn btn-success rounded-pill">Torna alla home</Link>
    </div>
  )
}

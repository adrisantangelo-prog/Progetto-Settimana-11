import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function SearchForm({ className = '' }) {
  const [q, setQ] = useState('') // input controllato
  const navigate = useNavigate()
  const valid = q.trim().length >= 3

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!valid) return
    navigate(`/search?q=${encodeURIComponent(q.trim())}`)
  }

  return (
    <form onSubmit={handleSubmit} className={`search-box ${className}`} role="search">
      <i className="bi bi-search" aria-hidden="true" />
      <input
        type="search"
        placeholder="Cerca un brano…"
        title="Scrivi almeno 3 caratteri"
        aria-label="Cerca brani o artisti"
        value={q}
        onChange={(e) => setQ(e.target.value)}
      />
      <button type="submit" disabled={!valid} aria-label="Avvia ricerca">
        <i className="bi bi-arrow-right" />
      </button>
    </form>
  )
}

import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import SongGrid from '../components/SongGrid'
import { searchSongs, selectSearch } from '../features/songs/songsSlice'

const SORTS = {
  rilevanza: { label: 'Rilevanza', fn: null },
  titolo: { label: 'Titolo', fn: (a, b) => a.title.localeCompare(b.title) },
  durata: { label: 'Durata', fn: (a, b) => a.duration - b.duration },
}

export default function SearchResults() {
  const [params] = useSearchParams()
  const q = params.get('q') ?? ''
  const dispatch = useDispatch()
  const { items, status, error } = useSelector(selectSearch)
  const [sort, setSort] = useState('rilevanza')

  useEffect(() => {
    if (q.trim().length < 3) return
    const promise = dispatch(searchSongs(q))
    return () => promise.abort() // annulla la ricerca precedente
  }, [q, dispatch])

  // toSorted non muta lo stato Redux
  const sorted = SORTS[sort].fn ? items.toSorted(SORTS[sort].fn) : items

  return (
    <>
      <h1 className="page-title">Risultati per “{q}”</h1>
      <div className="sort-pills mb-4" role="group" aria-label="Ordina risultati">
        {Object.entries(SORTS).map(([key, { label }]) => (
          <button
            key={key}
            type="button"
            className={`sort-pill ${sort === key ? 'active' : ''}`}
            aria-pressed={sort === key}
            onClick={() => setSort(key)}
          >
            {label}
          </button>
        ))}
      </div>
      <SongGrid songs={sorted} status={status} error={error} emptyText={`Nessun risultato per “${q}”.`} />
    </>
  )
}

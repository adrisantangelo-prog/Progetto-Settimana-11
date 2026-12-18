import { Link, useParams } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { Spinner, Alert } from 'react-bootstrap'
import TrackList from '../components/TrackList'
import { useGetArtistTracksQuery } from '../features/api/deezerApi'
import { playQueue } from '../features/player/playerSlice'
import { artistSrc } from '../utils/images'

export default function Artist() {
  const { nome } = useParams()
  const dispatch = useDispatch()
  const { data = [], isLoading, isError } = useGetArtistTracksQuery(nome)
  const artist = data[0]?.artist

  if (isLoading) return <div className="py-5 text-center"><Spinner animation="border" variant="success" /></div>
  if (isError) return <Alert variant="danger">Errore nel caricamento dell'artista.</Alert>

  return (
    <>
      <header className="hero">
        {artist ? (
          <img src={artistSrc(artist, 'xl')} alt={nome} className="hero-cover hero-cover-round" />
        ) : (
          <span className="hero-cover hero-cover-round hero-cover-empty"><i className="bi bi-person" /></span>
        )}
        <div className="hero-info">
          <p className="hero-kicker">Artista</p>
          <h1 className="hero-title">{nome}</h1>
          {data.length > 0 && (
            <>
              <p className="hero-meta">{data.length} brani trovati</p>
              <button type="button" className="btn-play-big" onClick={() => dispatch(playQueue({ songs: data, index: 0 }))}>
                <i className="bi bi-play-fill" /> Riproduci
              </button>
            </>
          )}
        </div>
      </header>

      {data.length === 0 ? (
        <p className="empty-text">
          Nessun brano trovato per questo artista.{' '}
          <Link to={`/search?q=${encodeURIComponent(nome)}`}>Prova la ricerca libera</Link>
        </p>
      ) : (
        <>
          <h2 className="section-title">Brani popolari</h2>
          <TrackList songs={data} showCover />
        </>
      )}
    </>
  )
}

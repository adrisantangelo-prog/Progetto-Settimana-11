import { Link, useParams } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { Spinner, Alert } from 'react-bootstrap'
import TrackList from '../components/TrackList'
import { useGetAlbumQuery } from '../features/api/deezerApi'
import { playQueue } from '../features/player/playerSlice'
import { formatTotal } from '../utils/format'
import { coverSrc, coverSrcSet, artistSrc } from '../utils/images'

export default function Album() {
  const { id } = useParams()
  const dispatch = useDispatch()
  const { data: album, isLoading, isError } = useGetAlbumQuery(id)

  if (isLoading) return <div className="py-5 text-center"><Spinner animation="border" variant="success" /></div>
  if (isError || !album || album.error) return <Alert variant="danger">Album non trovato.</Alert>

  // i brani dell'album non contengono l'oggetto album: lo aggiungiamo noi (con tutte le misure di copertina)
  const albumInfo = {
    id: album.id, title: album.title,
    cover_small: album.cover_small, cover_medium: album.cover_medium,
    cover_big: album.cover_big, cover_xl: album.cover_xl,
  }
  const songs = (album.tracks?.data ?? []).map((t) => ({ ...t, album: albumInfo }))
  const genre = album.genres?.data?.[0]?.name
  const year = album.release_date?.slice(0, 4)

  return (
    <>
      <header className="hero">
        <img
          src={coverSrc(album, 'xl')}
          srcSet={coverSrcSet(album)}
          sizes="240px"
          alt={album.title}
          className="hero-cover"
        />
        <div className="hero-info">
          <p className="hero-kicker">Album</p>
          <h1 className="hero-title">{album.title}</h1>
          <div className="d-flex flex-wrap align-items-center gap-2 mb-2">
            <Link to={`/artista/${encodeURIComponent(album.artist.name)}`} className="artist-chip">
              <img src={artistSrc(album.artist, 'small')} alt="" width={24} height={24} />
              {album.artist.name}
            </Link>
            {genre && <span className="genre-pill">{genre}</span>}
          </div>
          <p className="hero-meta">
            {year && <>Anno di uscita {year} · </>}
            {album.nb_tracks} brani · Durata totale {formatTotal(album.duration)}
          </p>
          <button type="button" className="btn-play-big" onClick={() => dispatch(playQueue({ songs, index: 0 }))}>
            <i className="bi bi-play-fill" /> Riproduci l'album
          </button>
        </div>
      </header>

      <h2 className="section-title">Brani</h2>
      <TrackList songs={songs} />
    </>
  )
}

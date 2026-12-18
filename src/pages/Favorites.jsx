import { Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import TrackList from '../components/TrackList'
import { selectLiked, selectLikedCount, selectLikedTotalDuration, clearLiked } from '../features/liked/likedSlice'
import { playQueue } from '../features/player/playerSlice'
import { formatTotal } from '../utils/format'

export default function Favorites() {
  const dispatch = useDispatch()
  const songs = useSelector(selectLiked)
  const count = useSelector(selectLikedCount)
  const total = useSelector(selectLikedTotalDuration)

  return (
    <>
      <header className="hero">
        <span className="hero-cover hero-cover-liked" aria-hidden="true">
          <i className="bi bi-heart-fill" />
        </span>
        <div className="hero-info">
          <p className="hero-kicker">Playlist</p>
          <h1 className="hero-title">I tuoi preferiti</h1>
          {count > 0 ? (
            <>
              <p className="hero-meta">
                {count} {count === 1 ? 'brano' : 'brani'} · Durata totale {formatTotal(total)}
              </p>
              <div className="d-flex gap-2 flex-wrap">
                <button type="button" className="btn-play-big" onClick={() => dispatch(playQueue({ songs, index: 0 }))}>
                  <i className="bi bi-play-fill" /> Riproduci tutti
                </button>
                <button type="button" className="btn-ghost" onClick={() => dispatch(clearLiked())}>
                  <i className="bi bi-trash3" /> Svuota
                </button>
              </div>
            </>
          ) : (
            <p className="hero-meta">
              Nessun brano tra i preferiti: tocca il cuore sotto un brano per salvarlo.{' '}
              <Link to="/">Torna alla home</Link>
            </p>
          )}
        </div>
      </header>

      {count > 0 && <TrackList songs={songs} showCover />}
    </>
  )
}

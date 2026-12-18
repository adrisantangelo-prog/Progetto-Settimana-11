import { Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import HeartButton from './HeartButton'
import { playQueue, togglePlay, selectCurrentSong, selectPlayer } from '../features/player/playerSlice'
import { coverSrc } from '../utils/images'
import { formatTime } from '../utils/format'

// Lista brani in stile tracklist (pagine Album, Artista, Preferiti)
export default function TrackList({ songs, showCover = false }) {
  const dispatch = useDispatch()
  const current = useSelector(selectCurrentSong)
  const { isPlaying } = useSelector(selectPlayer)

  return (
    <ol className="tracklist">
      {songs.map((song, i) => {
        const isCurrent = current?.id === song.id
        const playing = isCurrent && isPlaying
        return (
          <li key={song.id} className={`track-row ${isCurrent ? 'is-current' : ''}`}>
            <span className="track-num">{playing ? <i className="bi bi-soundwave" /> : i + 1}</span>
            {showCover && (
              <img src={coverSrc(song.album, 'medium')} alt="" width={44} height={44} className="track-cover" loading="lazy" />
            )}
            <div className="track-info">
              <span className="track-title text-truncate">{song.title}</span>
              <Link to={`/artista/${encodeURIComponent(song.artist.name)}`} className="track-artist text-truncate">
                {song.artist.name}
              </Link>
            </div>
            <span className="track-duration">{formatTime(song.duration)}</span>
            <button
              type="button"
              className="track-play"
              onClick={() => (isCurrent ? dispatch(togglePlay()) : dispatch(playQueue({ songs, index: i })))}
              aria-label={playing ? `Metti in pausa ${song.title}` : `Riproduci ${song.title}`}
            >
              <i className={`bi ${playing ? 'bi-pause-fill' : 'bi-play-fill'}`} />
            </button>
            <HeartButton song={song} boxed />
          </li>
        )
      })}
    </ol>
  )
}

import { Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import HeartButton from './HeartButton'
import { playQueue, togglePlay, selectCurrentSong, selectPlayer } from '../features/player/playerSlice'
import { coverSrc, coverSrcSet } from '../utils/images'
import { formatTime } from '../utils/format'

// songs + index servono per creare la coda del player
export default function SongCard({ songs, index, showAlbum = true }) {
  const song = songs[index]
  const dispatch = useDispatch()
  const current = useSelector(selectCurrentSong)
  const { isPlaying } = useSelector(selectPlayer)
  const isCurrent = current?.id === song.id

  const handlePlay = () => {
    if (isCurrent) dispatch(togglePlay())
    else dispatch(playQueue({ songs, index }))
  }

  return (
    <article className={`ts-card ${isCurrent ? 'is-current' : ''}`}>
      <div className="ts-cover">
        <img
          src={coverSrc(song.album)}
          srcSet={coverSrcSet(song.album)}
          sizes="(max-width: 576px) 50vw, (max-width: 1400px) 25vw, 260px"
          alt={song.album?.title ?? ''}
          loading="lazy"
          decoding="async"
        />
        <span className="ts-tag">Brano</span>
        <button
          type="button"
          className="ts-play"
          onClick={handlePlay}
          aria-label={isCurrent && isPlaying ? `Metti in pausa ${song.title}` : `Riproduci ${song.title}`}
        >
          <i className={`bi ${isCurrent && isPlaying ? 'bi-pause-fill' : 'bi-play-fill'}`} />
        </button>
      </div>

      <div className="ts-card-body">
        <h3 className="ts-title text-truncate" title={song.title}>{song.title}</h3>
        <Link to={`/artista/${encodeURIComponent(song.artist.name)}`} className="ts-sub text-truncate d-block">
          {song.artist.name}
        </Link>
        {showAlbum && song.album && (
          <Link to={`/album/${song.album.id}`} className="ts-album-pill text-truncate">
            {song.album.title}
          </Link>
        )}
        <div className="ts-card-foot">
          <span className="ts-duration">{formatTime(song.duration)}</span>
          <HeartButton song={song} />
        </div>
      </div>
    </article>
  )
}

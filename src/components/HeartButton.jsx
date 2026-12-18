import { useDispatch, useSelector } from 'react-redux'
import { toggleLike, selectIsLiked } from '../features/liked/likedSlice'

export default function HeartButton({ song, boxed = false }) {
  const dispatch = useDispatch()
  const liked = useSelector(selectIsLiked(song.id))

  return (
    <button
      type="button"
      className={`heart-btn ${boxed ? 'heart-boxed' : ''} ${liked ? 'is-liked' : ''}`}
      aria-pressed={liked}
      aria-label={liked ? `Rimuovi ${song.title} dai preferiti` : `Aggiungi ${song.title} ai preferiti`}
      onClick={() => dispatch(toggleLike(song))}
    >
      <i className={`bi ${liked ? 'bi-heart-fill' : 'bi-heart'}`} />
    </button>
  )
}

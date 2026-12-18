import { NavLink } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import Logo from './Logo'
import SearchForm from './SearchForm'
import { selectLiked, selectLikedCount } from '../features/liked/likedSlice'
import { playQueue, selectCurrentSong } from '../features/player/playerSlice'

export default function Sidebar() {
  const dispatch = useDispatch()
  const count = useSelector(selectLikedCount)
  const liked = useSelector(selectLiked)
  const current = useSelector(selectCurrentSong)

  return (
    <aside className="sidebar">
      <div className="px-3 pt-3">
        <Logo />
      </div>

      <nav className="side-nav px-2 mt-3">
        <NavLink to="/" end className="side-link">
          <i className="bi bi-house-door-fill" /> Home
        </NavLink>
        <NavLink to="/preferiti" className="side-link">
          <i className="bi bi-heart-fill" /> Preferiti
          {count > 0 && <span className="side-badge">{count}</span>}
        </NavLink>
      </nav>

      <div className="px-3 mt-2">
        <SearchForm />
      </div>

      <p className="side-label px-3 mt-4 mb-2">I tuoi preferiti</p>
      <ul className="side-favs px-2">
        {liked.length === 0 && <li className="side-fav-empty px-2">Nessun brano salvato</li>}
        {liked.map((song, i) => (
          <li key={song.id}>
            <button
              type="button"
              className={`side-fav ${current?.id === song.id ? 'is-current' : ''}`}
              onClick={() => dispatch(playQueue({ songs: liked, index: i }))}
              title={`${song.title} · ${song.artist.name}`}
            >
              <i className="bi bi-heart-fill" aria-hidden="true" />
              <span className="text-truncate">{song.title}</span>
            </button>
          </li>
        ))}
      </ul>

      <div className="side-auth px-3 pb-3">
        <button type="button" className="auth-btn auth-btn-solid">Sign Up</button>
        <button type="button" className="auth-btn auth-btn-outline">Login</button>
        <p className="side-legal">
          <a href="#">Cookie Policy</a> | <a href="#">Privacy</a>
        </p>
      </div>
    </aside>
  )
}

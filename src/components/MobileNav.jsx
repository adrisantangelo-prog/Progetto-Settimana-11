import { NavLink } from 'react-router-dom'
import { useSelector } from 'react-redux'
import Logo from './Logo'
import SearchForm from './SearchForm'
import { selectLikedCount } from '../features/liked/likedSlice'

// Visibile solo sotto i 936px (vedi index.css)
export default function MobileNav() {
  const count = useSelector(selectLikedCount)

  return (
    <header className="mobile-nav px-3 py-2">
      <div className="d-flex align-items-center gap-3 flex-wrap">
        <Logo small />
        <NavLink to="/" end className="side-link side-link-inline">Home</NavLink>
        <NavLink to="/preferiti" className="side-link side-link-inline">
          Preferiti {count > 0 && <span className="side-badge">{count}</span>}
        </NavLink>
        <SearchForm className="flex-grow-1" />
      </div>
    </header>
  )
}

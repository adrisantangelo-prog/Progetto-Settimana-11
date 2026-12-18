import { Link } from 'react-router-dom'

export default function Logo({ small = false }) {
  return (
    <Link to="/" className={`logo ${small ? 'logo-sm' : ''}`} aria-label="TsunamiSong, vai alla home">
      <span className="logo-icon" aria-hidden="true">
        <i className="bi bi-water" />
      </span>
      <span className="logo-text">
        Tsunami<span className="logo-accent">Song</span>
      </span>
    </Link>
  )
}

import { useNavigate } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";

// Barra in alto: frecce avanti/indietro, tema, badge utente
export default function TopLinks() {
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();
  // Link segnaposto: per ora non portano da nessuna parte
  const LINKS = [
    "Trending",
    "Podcast",
    "Moods and Genres",
    "New Releases",
    "Discover",
  ];

  return (
    <div className="topbar">
      <div className="d-flex gap-2">
        <button
          type="button"
          className="round-btn"
          onClick={() => navigate(-1)}
          aria-label="Indietro"
        >
          <i className="bi bi-chevron-left" />
        </button>
        <button
          type="button"
          className="round-btn"
          onClick={() => navigate(1)}
          aria-label="Avanti"
        >
          <i className="bi bi-chevron-right" />
        </button>
      </div>
      <nav className="top-links" aria-label="Sezioni">
        {LINKS.map((label) => (
          <a
            key={label}
            href="#"
            className="top-link"
            onClick={(e) => e.preventDefault()}
          >
            {label}
          </a>
        ))}
      </nav>
      <div className="d-flex align-items-center gap-2">
        <button
          type="button"
          className="round-btn"
          onClick={toggleTheme}
          aria-label={
            theme === "dark" ? "Passa al tema chiaro" : "Passa al tema scuro"
          }
        >
          <i
            className={`bi ${theme === "dark" ? "bi-sun-fill" : "bi-moon-fill"}`}
          />
        </button>
        <span className="user-pill">
          <i className="bi bi-person-circle" /> Studente Epicode
        </span>
      </div>
    </div>
  );
}

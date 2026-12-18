import { createContext, useContext, useEffect, useState } from 'react'

const ThemeContext = createContext(null)

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('tsunamisong-theme') ?? 'dark'
    } catch {
      return 'dark'
    }
  })

  useEffect(() => {
    // Bootstrap 5.3 gestisce il tema con data-bs-theme
    document.documentElement.setAttribute('data-bs-theme', theme)
    try {
      localStorage.setItem('tsunamisong-theme', theme)
    } catch {
      /* ignore */
    }
  }, [theme])

  const toggleTheme = () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))

  return <ThemeContext.Provider value={{ theme, toggleTheme }}>{children}</ThemeContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export const useTheme = () => useContext(ThemeContext)

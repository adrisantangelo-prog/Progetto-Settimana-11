const KEY = 'tsunamisong-state'

// Legge lo stato salvato. Se manca o è corrotto restituisce undefined,
// così configureStore usa gli initialState delle slice.
export const loadState = () => {
  try {
    const raw = localStorage.getItem(KEY)
    if (raw === null) return undefined
    return JSON.parse(raw)
  } catch {
    return undefined
  }
}

export const saveState = (state) => {
  try {
    localStorage.setItem(KEY, JSON.stringify(state))
  } catch {
    // quota piena o modalità privata: ignoriamo
  }
}

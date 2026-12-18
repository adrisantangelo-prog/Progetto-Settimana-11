import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { BASE_URL } from '../api/deezerApi'

// Le tre sezioni della Home
export const HOME_SECTIONS = [
  { key: 'rock', title: 'Suggerimenti rock', query: 'queen' },
  { key: 'pop', title: 'Suggerimenti pop', query: 'katyperry' },
  { key: 'hiphop', title: 'Suggerimenti hip hop', query: 'eminem' },
]

const fetchTracks = async (query, signal) => {
  const res = await fetch(`${BASE_URL}/search?q=${encodeURIComponent(query)}`, { signal })
  if (!res.ok) throw new Error(`Errore ${res.status}`)
  const json = await res.json()
  return json.data ?? []
}

export const fetchSection = createAsyncThunk(
  'songs/fetchSection',
  async ({ key, query }, { signal }) => ({ key, tracks: (await fetchTracks(query, signal)).slice(0, 10) })
)

// La promise restituita da dispatch(searchSongs(q)) ha .abort():
// SearchResults lo chiama nel cleanup di useEffect
export const searchSongs = createAsyncThunk(
  'songs/search',
  async (query, { signal }) => fetchTracks(query, signal)
)

const initialState = {
  sections: {}, // { rock: { items, status, error } }
  search: { query: '', items: [], status: 'idle', error: null },
}

const songsSlice = createSlice({
  name: 'songs',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchSection.pending, (state, action) => {
        const { key } = action.meta.arg
        state.sections[key] = { items: state.sections[key]?.items ?? [], status: 'loading', error: null }
      })
      .addCase(fetchSection.fulfilled, (state, action) => {
        state.sections[action.payload.key] = { items: action.payload.tracks, status: 'succeeded', error: null }
      })
      .addCase(fetchSection.rejected, (state, action) => {
        const { key } = action.meta.arg
        state.sections[key] = { items: [], status: 'failed', error: action.error.message }
      })
      .addCase(searchSongs.pending, (state, action) => {
        state.search = { query: action.meta.arg, items: [], status: 'loading', error: null }
      })
      .addCase(searchSongs.fulfilled, (state, action) => {
        state.search.items = action.payload
        state.search.status = 'succeeded'
      })
      .addCase(searchSongs.rejected, (state, action) => {
        // una ricerca annullata non è un errore da mostrare
        if (action.meta.aborted) return
        state.search.status = 'failed'
        state.search.error = action.error.message
      })
  },
})

// Oggetto costante: restituire un nuovo {} a ogni chiamata causa rerender inutili
const EMPTY_SECTION = { items: [], status: 'idle', error: null }
export const selectSection = (key) => (state) => state.songs.sections[key] ?? EMPTY_SECTION
export const selectSearch = (state) => state.songs.search

export default songsSlice.reducer

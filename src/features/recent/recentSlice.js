import { createSlice } from '@reduxjs/toolkit'
import { playQueue } from '../player/playerSlice'

const MAX = 8

const pushRecent = (state, song) => {
  if (!song) return
  state.items = [song, ...state.items.filter((s) => s.id !== song.id)].slice(0, MAX)
}

const recentSlice = createSlice({
  name: 'recent',
  initialState: { items: [] },
  reducers: {
    // usato dal Player quando il brano cambia con Successivo/Precedente
    addRecent: (state, action) => pushRecent(state, action.payload),
  },
  extraReducers: (builder) => {
    // una sola action (playQueue) aggiorna due slice: player e recent
    builder.addCase(playQueue, (state, action) => {
      const { songs, index = 0 } = action.payload
      pushRecent(state, songs[index])
    })
  },
})

export const { addRecent } = recentSlice.actions
export const selectRecent = (state) => state.recent.items

export default recentSlice.reducer

import { createSlice, createSelector } from '@reduxjs/toolkit'

// Salviamo il brano intero, così la pagina Preferiti non deve rifare fetch
const likedSlice = createSlice({
  name: 'liked',
  initialState: { items: [] },
  reducers: {
    toggleLike: (state, action) => {
      const song = action.payload
      const i = state.items.findIndex((s) => s.id === song.id)
      if (i === -1) state.items.push(song)
      else state.items.splice(i, 1)
    },
    clearLiked: (state) => {
      state.items = []
    },
  },
})

export const { toggleLike, clearLiked } = likedSlice.actions

export const selectLiked = (state) => state.liked.items
export const selectLikedCount = (state) => state.liked.items.length
export const selectIsLiked = (id) => (state) => state.liked.items.some((s) => s.id === id)
export const selectLikedTotalDuration = createSelector([selectLiked], (items) =>
  items.reduce((tot, s) => tot + (s.duration ?? 0), 0)
)

export default likedSlice.reducer

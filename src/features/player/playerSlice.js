import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  queue: [],
  index: -1,
  isPlaying: false,
  volume: 0.7,
  repeat: false,
  shuffle: false,
}

const playerSlice = createSlice({
  name: 'player',
  initialState,
  reducers: {
    // Parte un brano: la coda diventa la lista da cui è partito.
    // Anche recentSlice ascolta questa action (extraReducers).
    playQueue: (state, action) => {
      const { songs, index = 0 } = action.payload
      state.queue = songs
      state.index = index
      state.isPlaying = true
    },
    togglePlay: (state) => {
      if (state.index !== -1) state.isPlaying = !state.isPlaying
    },
    setPlaying: (state, action) => {
      state.isPlaying = action.payload
    },
    next: (state) => {
      if (!state.queue.length) return
      if (state.shuffle && state.queue.length > 1) {
        let r
        do r = Math.floor(Math.random() * state.queue.length)
        while (r === state.index)
        state.index = r
      } else if (state.index < state.queue.length - 1) {
        state.index += 1
      } else {
        state.isPlaying = false // fine coda
        return
      }
      state.isPlaying = true
    },
    prev: (state) => {
      if (state.index > 0) state.index -= 1
      state.isPlaying = true
    },
    setVolume: (state, action) => {
      state.volume = action.payload
    },
    toggleRepeat: (state) => {
      state.repeat = !state.repeat
    },
    toggleShuffle: (state) => {
      state.shuffle = !state.shuffle
    },
  },
})

export const { playQueue, togglePlay, setPlaying, next, prev, setVolume, toggleRepeat, toggleShuffle } =
  playerSlice.actions

export const selectPlayer = (state) => state.player
export const selectCurrentSong = (state) => state.player.queue[state.player.index] ?? null

export default playerSlice.reducer

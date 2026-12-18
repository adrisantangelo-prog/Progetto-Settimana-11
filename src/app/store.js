import { configureStore, combineReducers } from '@reduxjs/toolkit'
import songsReducer from '../features/songs/songsSlice'
import likedReducer from '../features/liked/likedSlice'
import playerReducer from '../features/player/playerSlice'
import recentReducer from '../features/recent/recentSlice'
import { deezerApi } from '../features/api/deezerApi'
import { loadState, saveState } from './localStorage'

export const rootReducer = combineReducers({
  songs: songsReducer,
  liked: likedReducer,
  player: playerReducer,
  recent: recentReducer,
  [deezerApi.reducerPath]: deezerApi.reducer,
})

// Factory: utile nei test per avere uno store pulito ogni volta
export const makeStore = (preloadedState) =>
  configureStore({
    reducer: rootReducer,
    preloadedState,
    middleware: (getDefault) => getDefault().concat(deezerApi.middleware),
  })

export const store = makeStore(loadState())

// Persistiamo solo preferiti e recenti
let last = {}
store.subscribe(() => {
  const { liked, recent } = store.getState()
  if (liked !== last.liked || recent !== last.recent) {
    last = { liked, recent }
    saveState({ liked, recent })
  }
})

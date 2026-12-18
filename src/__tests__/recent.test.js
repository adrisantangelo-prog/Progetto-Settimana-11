import recentReducer from '../features/recent/recentSlice'
import playerReducer, { playQueue } from '../features/player/playerSlice'

const songs = [{ id: 1 }, { id: 2 }, { id: 3 }]

describe('playQueue aggiorna due slice', () => {
  it('player: imposta coda e indice', () => {
    const state = playerReducer(undefined, playQueue({ songs, index: 1 }))
    expect(state.queue).toHaveLength(3)
    expect(state.index).toBe(1)
    expect(state.isPlaying).toBe(true)
  })

  it('recent: aggiunge il brano in testa senza duplicati', () => {
    let state = recentReducer(undefined, playQueue({ songs, index: 0 }))
    state = recentReducer(state, playQueue({ songs, index: 1 }))
    state = recentReducer(state, playQueue({ songs, index: 0 }))
    expect(state.items.map((s) => s.id)).toEqual([1, 2])
  })
})

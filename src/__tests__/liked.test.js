import likedReducer, { toggleLike, clearLiked, selectLikedTotalDuration } from '../features/liked/likedSlice'

const song = { id: 1, title: 'Bohemian Rhapsody', duration: 354 }

describe('likedSlice', () => {
  it('toggleLike aggiunge e poi rimuove il brano', () => {
    let state = likedReducer(undefined, toggleLike(song))
    expect(state.items).toHaveLength(1)
    state = likedReducer(state, toggleLike(song))
    expect(state.items).toHaveLength(0)
  })

  it('clearLiked svuota i preferiti', () => {
    const state = likedReducer({ items: [song] }, clearLiked())
    expect(state.items).toEqual([])
  })

  it('calcola la durata totale', () => {
    const state = { liked: { items: [song, { id: 2, duration: 46 }] } }
    expect(selectLikedTotalDuration(state)).toBe(400)
  })
})

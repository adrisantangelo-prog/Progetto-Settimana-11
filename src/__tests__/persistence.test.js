import { loadState, saveState } from '../app/localStorage'

describe('persistenza', () => {
  beforeEach(() => localStorage.clear())

  it('salva e rilegge lo stato', () => {
    saveState({ liked: { items: [{ id: 7 }] } })
    expect(loadState()).toEqual({ liked: { items: [{ id: 7 }] } })
  })

  it('restituisce undefined se il JSON è corrotto', () => {
    localStorage.setItem('tsunamisong-state', '{rotto')
    expect(loadState()).toBeUndefined()
  })
})

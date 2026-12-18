import { render, screen } from '@testing-library/react'
import { Provider } from 'react-redux'
import { MemoryRouter, Routes, Route } from 'react-router-dom'
import { makeStore } from '../app/store'
import SearchResults from '../pages/SearchResults'

const fakeTracks = [
  { id: 1, title: 'Wish You Were Here', duration: 334, artist: { name: 'Pink Floyd' }, album: { id: 10, title: 'WYWH', cover_medium: '' } },
]

describe('SearchResults', () => {
  afterEach(() => vi.restoreAllMocks())

  it('legge q dall\'URL, chiama fetch e mostra i risultati', async () => {
    const spy = vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: true,
      json: async () => ({ data: fakeTracks }),
    })

    render(
      <Provider store={makeStore()}>
        <MemoryRouter initialEntries={['/search?q=pink%20floyd']}>
          <Routes>
            <Route path="/search" element={<SearchResults />} />
          </Routes>
        </MemoryRouter>
      </Provider>
    )

    expect(await screen.findByText(/Wish You Were Here/)).toBeInTheDocument()
    expect(spy.mock.calls[0][0]).toContain('q=pink%20floyd')
  })
})

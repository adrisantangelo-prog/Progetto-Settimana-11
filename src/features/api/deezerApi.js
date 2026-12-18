import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'

// In sviluppo passiamo dal proxy di Vite (vedi vite.config.js), che evita il blocco CORS.
// Per usare un altro indirizzo crea un file .env con VITE_API_URL=...
export const BASE_URL = import.meta.env.VITE_API_URL ?? '/deezer'

// Se il proxy risponde con errore di autorizzazione, aggiungi negli headers:
// { 'X-RapidAPI-Host': 'deezerdevs-deezer.p.rapidapi.com', 'X-RapidAPI-Key': rapidApiKey }
export const deezerApi = createApi({
  reducerPath: 'deezerApi',
  baseQuery: fetchBaseQuery({ baseUrl: BASE_URL }),
  endpoints: (builder) => ({
    getArtistTracks: builder.query({
      query: (nome) => `/search?q=${encodeURIComponent(nome)}`,
      // Teniamo solo i brani di quell'artista (la ricerca è "libera")
      transformResponse: (res, _meta, nome) =>
        (res?.data ?? []).filter(
          (t) => t.artist?.name?.toLowerCase() === nome.toLowerCase()
        ),
    }),
    getAlbum: builder.query({
      query: (id) => `/album/${id}`,
    }),
  }),
})

export const { useGetArtistTracksQuery, useGetAlbumQuery } = deezerApi

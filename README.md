# 🌊 TsunamiSong

Web app musicale in stile Spotify realizzata in **React** con lo stato gestito tramite **Redux Toolkit**.
Permette di esplorare brani, cercare artisti, ascoltare le anteprime, salvare i preferiti e navigare tra album e artisti.

> Week Project **W11-D5 – "Spotify in Redux"** del corso **Epicode AI Full-Stack Developer**.

Aggiungi qui i tuoi screenshot, ad esempio:
![Home](./src/assets/img/home.png)
![Preferiti](./src/assets/img/preferiti.png)
![Artista](./src/assets/img/artista.png)

---

## ✨ Funzionalità

- **Home** con tre sezioni di brani suggeriti e la riga **"Ascoltati di recente"**
- **Ricerca** (minimo 3 caratteri) che porta su `/search?q=…`, con ordinamento per **rilevanza**, **titolo** o **durata**
- **Preferiti**: cuore su ogni brano, pagina dedicata con conteggio, durata totale, **Riproduci tutti** e **Svuota**; badge con il numero dei preferiti nella sidebar
- **Pagina Artista** (`/artista/:nome`) e **pagina Album** (`/album/:id`)
- **Player** con coda, Precedente/Successivo, passaggio automatico al brano dopo, ripeti, riproduzione casuale, barra di avanzamento cliccabile e volume
- **Persistenza**: preferiti e brani recenti restano salvati anche dopo il refresh (localStorage)
- **Tema chiaro/scuro** con React Context
- **Responsive**: sotto i 936px la sidebar lascia il posto a una barra con navigazione e ricerca
- **Copertine in alta risoluzione** (500px e 1000px con `srcSet`) e caricamento lazy delle immagini
- **Pagina 404**

---

## 🛠️ Tecnologie

| Area | Strumenti |
| --- | --- |
| UI | React 19, React Bootstrap, Bootstrap 5, Bootstrap Icons |
| Stato | Redux Toolkit (`createSlice`, `createAsyncThunk`, `createSelector`), React Redux |
| Dati | RTK Query, Fetch API, API di Deezer |
| Routing | React Router (`Outlet`, `useSearchParams`, `useParams`, `useNavigate`) |
| Build | Vite |
| Test | Vitest, Testing Library, jsdom |

---

## 🚀 Avvio del progetto

```bash
# 1. Clona il repository
git clone https://github.com/<tuo-utente>/progetto-settimana-11.git
cd progetto-settimana-11

# 2. Installa le dipendenze
npm install

# 3. Avvia in sviluppo
npm run dev
```

L'app sarà disponibile su `http://localhost:5173`.

### Altri comandi

| Comando | Cosa fa |
| --- | --- |
| `npm run build` | Crea la build di produzione in `dist/` |
| `npm run preview` | Avvia la build di produzione in locale |
| `npm test` | Esegue i test con Vitest |
| `npm run lint` | Controlla il codice con oxlint |

---

## 🔌 API

I dati arrivano dall'**API pubblica di Deezer**.
Per evitare il blocco **CORS** del browser, in sviluppo le richieste passano dal **proxy di Vite** (configurato in `vite.config.js`):

```
/deezer/search?q=queen  →  https://api.deezer.com/search?q=queen
/deezer/album/302127    →  https://api.deezer.com/album/302127
```

Per usare un altro indirizzo (ad esempio il proxy di Strive School) basta creare un file `.env`:

```
VITE_API_URL=https://striveschoolapi.herokuapp.com/api/deezer
```

> ⚠️ Il proxy di Vite funziona solo con `npm run dev` e `npm run preview`. Per pubblicare il sito online serve un proxy esterno o un'API che invii gli header CORS.

---

## 🗂️ Struttura delle cartelle

```
src/
├── app/
│   ├── store.js            # configureStore, preloadedState e store.subscribe
│   └── localStorage.js     # loadState / saveState con try/catch
├── features/
│   ├── api/deezerApi.js    # RTK Query: brani dell'artista e album
│   ├── songs/songsSlice.js # sezioni della Home e ricerca (createAsyncThunk)
│   ├── liked/likedSlice.js # preferiti e selettori
│   ├── player/playerSlice.js # coda, play/pausa, shuffle, ripeti, volume
│   └── recent/recentSlice.js # "Ascoltati di recente" (extraReducers)
├── components/             # Layout, Sidebar, MobileNav, Player, SongCard, TrackList…
├── pages/                  # Home, SearchResults, Favorites, Artist, Album, NotFound
├── context/ThemeContext.jsx
├── utils/                  # formattazione durate e URL delle copertine
└── __tests__/              # test con Vitest + Testing Library
```

---

## 🧠 Gestione dello stato

| Slice | Contenuto | Persistita |
| --- | --- | --- |
| `songs` | Sezioni della Home e risultati della ricerca | No |
| `liked` | Brani preferiti (oggetto completo del brano) | ✅ Sì |
| `player` | Coda, indice corrente, play/pausa, volume, ripeti, shuffle | No |
| `recent` | Ultimi 8 brani ascoltati | ✅ Sì |
| `deezerApi` | Cache di RTK Query per artisti e album | No |

Alcuni dettagli:

- **Una action, due slice**: `playQueue` aggiorna sia `player` (coda e indice) sia `recent`, che la intercetta con `extraReducers`.
- **Ricerca annullabile**: `SearchResults` chiama `promise.abort()` nel cleanup di `useEffect`, così una nuova ricerca annulla quella precedente.
- **Ordinamento senza mutazioni**: i risultati vengono ordinati con `toSorted()`, che non modifica lo stato di Redux.
- **Selettori stabili**: i valori derivati (come la durata totale dei preferiti) usano `createSelector`, per evitare rerender inutili.

---

## 💡 Snippet interessanti

### 1. Una action che aggiorna due slice

Quando parte un brano, `playQueue` imposta la coda nel player. La slice `recent` non ha bisogno di una action sua: ascolta la stessa `playQueue` con `extraReducers` e aggiunge il brano in cima alla lista, senza duplicati.

```js
// features/recent/recentSlice.js
const pushRecent = (state, song) => {
  if (!song) return
  state.items = [song, ...state.items.filter((s) => s.id !== song.id)].slice(0, MAX)
}

const recentSlice = createSlice({
  name: 'recent',
  initialState: { items: [] },
  reducers: {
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
```

### 2. Ricerca che annulla quella precedente

`dispatch` di un thunk creato con `createAsyncThunk` restituisce una promise con il metodo `.abort()`. Chiamandolo nel cleanup di `useEffect`, se l'utente cerca qualcos'altro prima che arrivi la risposta, la richiesta vecchia viene annullata e i risultati non si mescolano. I risultati vengono poi ordinati con `toSorted()`, che restituisce un nuovo array senza toccare lo stato di Redux.

```jsx
// pages/SearchResults.jsx
const [params] = useSearchParams()
const q = params.get('q') ?? ''

useEffect(() => {
  if (q.trim().length < 3) return
  const promise = dispatch(searchSongs(q))
  return () => promise.abort() // annulla la ricerca precedente
}, [q, dispatch])

const sorted = SORTS[sort].fn ? items.toSorted(SORTS[sort].fn) : items
```

Nel reducer, una ricerca annullata non viene trattata come un errore:

```js
.addCase(searchSongs.rejected, (state, action) => {
  if (action.meta.aborted) return
  state.search.status = 'failed'
  state.search.error = action.error.message
})
```

### 3. Persistenza in localStorage

All'avvio lo store riceve lo stato salvato come `preloadedState`. A ogni cambiamento `store.subscribe` salva solo preferiti e recenti, e scrive su localStorage solo quando una di queste due slice è davvero cambiata (Redux Toolkit crea un nuovo oggetto solo per le slice modificate).

```js
// app/store.js
export const makeStore = (preloadedState) =>
  configureStore({
    reducer: rootReducer,
    preloadedState,
    middleware: (getDefault) => getDefault().concat(deezerApi.middleware),
  })

export const store = makeStore(loadState())

let last = {}
store.subscribe(() => {
  const { liked, recent } = store.getState()
  if (liked !== last.liked || recent !== last.recent) {
    last = { liked, recent }
    saveState({ liked, recent })
  }
})
```

`loadState` è protetta da `try/catch`: se il JSON salvato è corrotto restituisce `undefined` e l'app riparte dagli stati iniziali invece di bloccarsi.

---

## 🧪 Test

```bash
npm test
```

8 test su 4 aree:

- **Preferiti**: aggiunta e rimozione con `toggleLike`, svuotamento, calcolo della durata totale
- **Player e recenti**: `playQueue` aggiorna entrambe le slice, i recenti non hanno duplicati
- **Persistenza**: salvataggio e lettura da localStorage, gestione del JSON corrotto
- **Ricerca**: `SearchResults` legge `q` dall'URL, chiama `fetch` (simulata con `vi.spyOn`) e mostra i risultati

---

## ✅ Consegna

| Livello | Requisito | Stato |
| --- | --- | --- |
| Base | Rotte con Layout e `<Outlet />` | ✅ |
| Base | Form di ricerca verso `/search?q=` | ✅ |
| Base | `SearchResults` con `useSearchParams` e `searchSongs` | ✅ |
| Base | `likedSlice` salva il brano intero | ✅ |
| Intermedia | Persistenza con `preloadedState` e `store.subscribe` | ✅ |
| Intermedia | Badge con il numero di preferiti | ✅ |
| Intermedia | Ordinamento dei risultati | ✅ |
| Intermedia | Pagina 404 | ✅ |
| Avanzata | Coda con Precedente/Successivo e passaggio automatico | ✅ |
| Avanzata | "Ascoltati di recente" con `extraReducers` | ✅ |
| Avanzata | Pagina Artista con RTK Query | ✅ |
| Avanzata | Almeno 3 test | ✅ |
| Extra | Riproduzione casuale | ✅ |
| Extra | Pagina Album | ✅ |
| Extra | Tema chiaro/scuro con Context | ✅ |
| Extra | Conversione a TypeScript | ❌ |

---

## 👤 Autore

Progetto realizzato come studente del corso **Epicode – AI Full-Stack Developer**.

*TsunamiSong è un progetto didattico senza scopo commerciale. I dati musicali e le anteprime audio appartengono a Deezer e ai rispettivi proprietari.*
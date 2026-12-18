// Deezer fornisce le copertine in 4 misure: small 56px, medium 250px, big 500px, xl 1000px.
// Usiamo big come immagine di base e xl per gli schermi ad alta densità (srcSet).
export const coverSrc = (album, size = 'big') =>
  album?.[`cover_${size}`] ?? album?.cover_big ?? album?.cover_medium ?? album?.cover ?? ''

export const coverSrcSet = (album) => {
  if (!album) return undefined
  const parts = []
  if (album.cover_big) parts.push(`${album.cover_big} 500w`)
  if (album.cover_xl) parts.push(`${album.cover_xl} 1000w`)
  return parts.length ? parts.join(', ') : undefined
}

export const artistSrc = (artist, size = 'big') =>
  artist?.[`picture_${size}`] ?? artist?.picture_medium ?? artist?.picture ?? ''

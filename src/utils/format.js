// 75 -> "1:15"
export const formatTime = (sec = 0) => {
  const s = Math.floor(sec || 0)
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`
}

// 2712 -> "45 min 12 s"
export const formatTotal = (sec = 0) => {
  const h = Math.floor(sec / 3600)
  const m = Math.floor((sec % 3600) / 60)
  const s = sec % 60
  return h ? `${h} h ${m} min` : `${m} min ${s} s`
}

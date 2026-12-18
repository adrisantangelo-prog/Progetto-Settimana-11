import { useEffect, useRef, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {
  selectPlayer, selectCurrentSong, togglePlay, setPlaying, next, prev,
  setVolume, toggleRepeat, toggleShuffle,
} from '../features/player/playerSlice'
import { addRecent } from '../features/recent/recentSlice'
import { formatTime } from '../utils/format'
import { coverSrc } from '../utils/images'

export default function Player() {
  const dispatch = useDispatch()
  const { isPlaying, volume, repeat, shuffle } = useSelector(selectPlayer)
  const song = useSelector(selectCurrentSong)
  const audioRef = useRef(null)
  const [time, setTime] = useState({ current: 0, duration: 0 })

  // Cambio brano: aggiorna i recenti (playQueue li aggiorna già, addRecent deduplica)
  useEffect(() => {
    if (song) dispatch(addRecent(song))
  }, [song, dispatch])

  // Play / pausa sincronizzati con Redux
  useEffect(() => {
    const audio = audioRef.current
    if (!audio || !song) return
    if (isPlaying) audio.play().catch(() => dispatch(setPlaying(false)))
    else audio.pause()
  }, [isPlaying, song, dispatch])

  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = volume
  }, [volume])

  const handleEnded = () => {
    if (repeat) {
      audioRef.current.currentTime = 0
      audioRef.current.play()
    } else {
      dispatch(next())
    }
  }

  const handleSeek = (e) => {
    const audio = audioRef.current
    if (!audio?.duration) return
    const rect = e.currentTarget.getBoundingClientRect()
    audio.currentTime = ((e.clientX - rect.left) / rect.width) * audio.duration
  }

  const progress = time.duration ? (time.current / time.duration) * 100 : 0

  return (
    <footer className="player">
      <audio
        ref={audioRef}
        src={song?.preview}
        onTimeUpdate={(e) => setTime({ current: e.target.currentTime, duration: e.target.duration || 0 })}
        onLoadedMetadata={(e) => setTime({ current: 0, duration: e.target.duration || 0 })}
        onEnded={handleEnded}
      />

      <div className="player-info">
        {song ? (
          <>
            <img src={coverSrc(song.album, 'medium')} alt="" width={56} height={56} className="player-cover" />
            <div className="min-w-0">
              <p className="player-title text-truncate">{song.title}</p>
              <p className="player-artist text-truncate">{song.artist.name}</p>
            </div>
          </>
        ) : (
          <>
            <span className="player-cover player-cover-empty" aria-hidden="true" />
            <div>
              <p className="player-title">Seleziona un brano</p>
              <p className="player-artist">—</p>
            </div>
          </>
        )}
      </div>

      <div className="player-center">
        <div className="player-controls">
          <button type="button" className={`ctrl ${shuffle ? 'active' : ''}`} onClick={() => dispatch(toggleShuffle())} aria-label="Casuale" aria-pressed={shuffle}>
            <i className="bi bi-shuffle" />
          </button>
          <button type="button" className="ctrl" onClick={() => dispatch(prev())} aria-label="Precedente">
            <i className="bi bi-skip-start-fill" />
          </button>
          <button type="button" className="ctrl ctrl-play" onClick={() => dispatch(togglePlay())} aria-label={isPlaying ? 'Pausa' : 'Play'}>
            <i className={`bi ${isPlaying ? 'bi-pause-fill' : 'bi-play-fill'}`} />
          </button>
          <button type="button" className="ctrl" onClick={() => dispatch(next())} aria-label="Successivo">
            <i className="bi bi-skip-end-fill" />
          </button>
          <button type="button" className={`ctrl ${repeat ? 'active' : ''}`} onClick={() => dispatch(toggleRepeat())} aria-label="Ripeti" aria-pressed={repeat}>
            <i className="bi bi-repeat" />
          </button>
        </div>
        <div className="player-progress">
          <small>{formatTime(time.current)}</small>
          <div className="progress-track flex-grow-1" onClick={handleSeek} role="slider" aria-label="Avanzamento" aria-valuenow={Math.round(progress)} aria-valuemin={0} aria-valuemax={100}>
            <div className="progress-fill" style={{ width: `${progress}%` }} />
          </div>
          <small>{formatTime(time.duration)}</small>
        </div>
      </div>

      <div className="player-volume">
        <i className="bi bi-volume-up" />
        <input
          type="range" min={0} max={1} step={0.01} value={volume}
          onChange={(e) => dispatch(setVolume(Number(e.target.value)))}
          className="volume-range" aria-label="Volume"
          style={{ "--vol": `${volume * 100}%` }}
        />
      </div>
    </footer>
  )
}

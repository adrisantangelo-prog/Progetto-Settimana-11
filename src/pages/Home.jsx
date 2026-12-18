import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import SongGrid from '../components/SongGrid'
import { HOME_SECTIONS, fetchSection, selectSection } from '../features/songs/songsSlice'
import { selectRecent } from '../features/recent/recentSlice'

function Section({ section }) {
  const { items, status, error } = useSelector(selectSection(section.key))
  return (
    <section className="mb-5">
      <h2 className="section-title">{section.title}</h2>
      <SongGrid songs={items} status={status} error={error} />
    </section>
  )
}

export default function Home() {
  const dispatch = useDispatch()
  const recent = useSelector(selectRecent)

  useEffect(() => {
    const promises = HOME_SECTIONS.map((s) => dispatch(fetchSection(s)))
    return () => promises.forEach((p) => p.abort())
  }, [dispatch])

  return (
    <>
      {recent.length > 0 && (
        <section className="mb-5">
          <h2 className="section-title">Ascoltati di recente</h2>
          <SongGrid songs={recent} />
        </section>
      )}
      {HOME_SECTIONS.map((s) => (
        <Section key={s.key} section={s} />
      ))}
    </>
  )
}

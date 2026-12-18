import { Row, Col, Alert, Placeholder } from 'react-bootstrap'
import SongCard from './SongCard'

function SkeletonGrid() {
  return (
    <Row xs={2} sm={3} lg={4} xxl={5} className="g-3" aria-busy="true" aria-label="Caricamento">
      {Array.from({ length: 5 }, (_, i) => (
        <Col key={i}>
          <div className="ts-card">
            <div className="ts-cover skeleton" />
            <div className="ts-card-body">
              <Placeholder as="p" animation="glow" className="mb-1"><Placeholder xs={8} /></Placeholder>
              <Placeholder as="p" animation="glow" className="mb-0"><Placeholder xs={5} /></Placeholder>
            </div>
          </div>
        </Col>
      ))}
    </Row>
  )
}

export default function SongGrid({ songs, status = 'succeeded', error, emptyText = 'Nessun brano trovato.', showAlbum }) {
  if (status === 'loading') return <SkeletonGrid />
  if (status === 'failed') return <Alert variant="danger">{error ?? 'Qualcosa è andato storto.'}</Alert>
  if (!songs.length) return <p className="empty-text">{emptyText}</p>

  return (
    <Row xs={2} sm={3} lg={4} xxl={5} className="g-3">
      {songs.map((s, i) => (
        <Col key={s.id}>
          <SongCard songs={songs} index={i} showAlbum={showAlbum} />
        </Col>
      ))}
    </Row>
  )
}

import { useState } from 'react'
import '../styles/Releases.css'

const releases = [
  {
    id: 1,
    title: 'Winner Season',
    artist: 'Blaze K',
    type: 'Album',
    year: '2025',
    img: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400&q=80',
  },
  {
    id: 2,
    title: 'Golden Hour',
    artist: 'Zara Gold',
    type: 'EP',
    year: '2025',
    img: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=400&q=80',
  },
  {
    id: 3,
    title: 'Street Code',
    artist: 'King Drip',
    type: 'Single',
    year: '2026',
    img: 'https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=400&q=80',
  },
  {
    id: 4,
    title: 'Log Drum Diary',
    artist: 'Nova Bae',
    type: 'Album',
    year: '2026',
    img: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&q=80',
  },
  {
    id: 5,
    title: 'Vibe Check',
    artist: 'Flex D',
    type: 'Single',
    year: '2026',
    img: 'https://images.unsplash.com/photo-1501386761578-eaa54b03e64d?w=400&q=80',
  },
  {
    id: 6,
    title: 'Midnight Feels',
    artist: 'Sade Vibes',
    type: 'EP',
    year: '2026',
    img: 'https://images.unsplash.com/photo-1598387993441-a364f854c3e1?w=400&q=80',
  },
]

const filters = ['All', 'Album', 'EP', 'Single']

export default function Releases() {
  const [filter, setFilter] = useState('All')
  const [playing, setPlaying] = useState(null)

  const filtered = filter === 'All' ? releases : releases.filter(r => r.type === filter)

  return (
    <section id="music" className="releases">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Discography</span>
          <h2>Latest Releases</h2>
        </div>
        <div className="filter-tabs">
          {filters.map(f => (
            <button
              key={f}
              className={`filter-tab ${filter === f ? 'active' : ''}`}
              onClick={() => setFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>
        <div className="releases-grid">
          {filtered.map(release => (
            <div className="release-card" key={release.id}>
              <div className="release-img-wrap">
                <img src={release.img} alt={release.title} loading="lazy" />
                <button
                  className={`play-btn ${playing === release.id ? 'playing' : ''}`}
                  onClick={() => setPlaying(playing === release.id ? null : release.id)}
                  aria-label={playing === release.id ? 'Pause' : 'Play'}
                >
                  {playing === release.id ? (
                    <svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>
                  ) : (
                    <svg viewBox="0 0 24 24" fill="currentColor"><polygon points="5,3 19,12 5,21"/></svg>
                  )}
                </button>
              </div>
              <div className="release-info">
                <span className="release-type">{release.type} · {release.year}</span>
                <h3>{release.title}</h3>
                <p>{release.artist}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

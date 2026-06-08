import { useState } from 'react'
import '../styles/Artists.css'

const artists = [
  {
    id: 1,
    name: 'Blaze K',
    genre: 'Afrobeats',
    img: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&q=80',
    bio: 'Chart-topping Afrobeats sensation with multiple platinum records.',
  },
  {
    id: 2,
    name: 'Zara Gold',
    genre: 'Afropop / R&B',
    img: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=400&q=80',
    bio: 'Soulful vocalist blending Afropop rhythms with rich R&B textures.',
  },
  {
    id: 3,
    name: 'King Drip',
    genre: 'Afrotrap',
    img: 'https://images.unsplash.com/photo-1571266028243-e4733b0f0bb0?w=400&q=80',
    bio: 'Street-bred storyteller fusing Afrotrap with raw street narratives.',
  },
  {
    id: 4,
    name: 'Nova Bae',
    genre: 'Amapiano',
    img: 'https://images.unsplash.com/photo-1500673922987-e212871fec22?w=400&q=80',
    bio: 'Amapiano queen bringing log drum rhythms to the global stage.',
  },
  {
    id: 5,
    name: 'Flex D',
    genre: 'Afrobeats / Dancehall',
    img: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=400&q=80',
    bio: 'High-energy performer bridging Afrobeats and Dancehall culture.',
  },
  {
    id: 6,
    name: 'Sade Vibes',
    genre: 'Neo-Soul / Afropop',
    img: 'https://images.unsplash.com/photo-1511367461989-f85a21fda167?w=400&q=80',
    bio: 'Neo-soul artist whose silky voice and deep lyrics move hearts worldwide.',
  },
]

export default function Artists() {
  const [active, setActive] = useState(null)

  return (
    <section id="artists" className="artists">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Our Roster</span>
          <h2>The Winnerman Artists</h2>
        </div>
        <div className="artists-grid">
          {artists.map(artist => (
            <div
              className={`artist-card ${active === artist.id ? 'active' : ''}`}
              key={artist.id}
              onClick={() => setActive(active === artist.id ? null : artist.id)}
            >
              <div className="artist-img-wrap">
                <img src={artist.img} alt={artist.name} loading="lazy" />
                <div className="artist-overlay">
                  <span className="artist-bio">{artist.bio}</span>
                </div>
              </div>
              <div className="artist-info">
                <h3>{artist.name}</h3>
                <span className="artist-genre">{artist.genre}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

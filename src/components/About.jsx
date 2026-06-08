import '../styles/About.css'

export default function About() {
  const stats = [
    { value: '10+', label: 'Artists' },
    { value: '50+', label: 'Releases' },
    { value: '5M+', label: 'Streams' },
    { value: '8+', label: 'Awards' },
  ]

  return (
    <section id="about" className="about">
      <div className="container">
        <div className="about-grid">
          <div className="about-text">
            <span className="section-label">About Us</span>
            <h2>More Than A Label,<br />We're A Movement</h2>
            <p>
              Winnerman Muzik is a premier African music label built on the belief that
              talent, hard work, and vision create timeless music. We discover, develop,
              and promote the most gifted artists across Afrobeats, Afropop, R&B, and beyond.
            </p>
            <p>
              From the studio to the world stage, we champion authentic storytelling and
              genre-defining sound. Every artist on our roster is a winner — and we prove it.
            </p>
            <a href="#artists" className="btn btn-primary">Meet Our Artists</a>
          </div>
          <div className="about-stats">
            {stats.map(s => (
              <div className="stat-card" key={s.label}>
                <span className="stat-value">{s.value}</span>
                <span className="stat-label">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

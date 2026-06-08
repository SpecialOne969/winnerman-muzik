import '../styles/Hero.css'

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-overlay" />
      <div className="hero-content">
        <p className="hero-tagline">Africa's Finest Sound</p>
        <h1 className="hero-title">
          WINNERMAN<br /><span>MUZIK</span>
        </h1>
        <p className="hero-sub">Where Winners Are Made &amp; Legends Are Born</p>
        <div className="hero-buttons">
          <a href="#music" className="btn btn-primary">Latest Releases</a>
          <a href="#artists" className="btn btn-outline">Our Artists</a>
        </div>
      </div>
      <div className="hero-scroll-indicator">
        <span>Scroll</span>
        <div className="scroll-line" />
      </div>
    </section>
  )
}

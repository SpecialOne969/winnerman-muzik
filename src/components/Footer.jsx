import '../styles/Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <span className="footer-logo">WINNERMAN<span>MUZIK</span></span>
            <p>Where Winners Are Made &amp; Legends Are Born.</p>
          </div>
          <div className="footer-links-group">
            <h4>Label</h4>
            <ul>
              {['About', 'Artists', 'Releases', 'Videos'].map(l => (
                <li key={l}><a href={`#${l.toLowerCase()}`}>{l}</a></li>
              ))}
            </ul>
          </div>
          <div className="footer-links-group">
            <h4>Company</h4>
            <ul>
              {['News', 'Contact', 'Careers', 'Press Kit'].map(l => (
                <li key={l}><a href="#contact">{l}</a></li>
              ))}
            </ul>
          </div>
          <div className="footer-links-group">
            <h4>Follow Us</h4>
            <ul>
              {['Instagram', 'Twitter/X', 'YouTube', 'TikTok', 'Spotify'].map(l => (
                <li key={l}><a href="#contact">{l}</a></li>
              ))}
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Winnerman Muzik. All rights reserved.</p>
          <div className="footer-legal">
            <a href="#contact">Privacy Policy</a>
            <a href="#contact">Terms of Use</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

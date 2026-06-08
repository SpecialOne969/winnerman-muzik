import '../styles/Videos.css'

const videos = [
  {
    id: 1,
    title: 'Blaze K – Winner Season (Official Video)',
    views: '2.4M views',
    thumb: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=600&q=80',
    youtubeId: 'dQw4w9WgXcQ',
  },
  {
    id: 2,
    title: 'Zara Gold – Golden Hour ft. Flex D',
    views: '1.8M views',
    thumb: 'https://images.unsplash.com/photo-1501386761578-eaa54b03e64d?w=600&q=80',
    youtubeId: 'dQw4w9WgXcQ',
  },
  {
    id: 3,
    title: 'Nova Bae – Amapiano All Night (Visualizer)',
    views: '950K views',
    thumb: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=600&q=80',
    youtubeId: 'dQw4w9WgXcQ',
  },
]

export default function Videos() {
  return (
    <section id="videos" className="videos">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Watch</span>
          <h2>Featured Videos</h2>
        </div>
        <div className="videos-grid">
          {videos.map((v, i) => (
            <a
              key={v.id}
              className={`video-card ${i === 0 ? 'featured' : ''}`}
              href={`https://www.youtube.com/watch?v=${v.youtubeId}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <div className="video-thumb">
                <img src={v.thumb} alt={v.title} loading="lazy" />
                <div className="video-play">
                  <svg viewBox="0 0 24 24" fill="currentColor"><polygon points="5,3 19,12 5,21"/></svg>
                </div>
              </div>
              <div className="video-info">
                <h3>{v.title}</h3>
                <span>{v.views}</span>
              </div>
            </a>
          ))}
        </div>
        <div className="videos-cta">
          <a
            href="https://www.youtube.com"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline"
          >
            View All Videos
          </a>
        </div>
      </div>
    </section>
  )
}

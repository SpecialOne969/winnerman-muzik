import '../styles/News.css'

const news = [
  {
    id: 1,
    date: 'June 1, 2026',
    tag: 'Announcement',
    title: 'Winnerman Muzik Signs Two New Artists for 2026 Roster',
    excerpt: 'The label continues its expansion with two exciting new signings set to drop projects this year.',
    img: 'https://images.unsplash.com/photo-1598387993441-a364f854c3e1?w=500&q=80',
  },
  {
    id: 2,
    date: 'May 18, 2026',
    tag: 'Award',
    title: 'Blaze K Wins Best Afrobeats Artist at the Continental Music Awards',
    excerpt: 'The award caps off a breakthrough year for Blaze K, whose album "Winner Season" topped charts in 12 countries.',
    img: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=500&q=80',
  },
  {
    id: 3,
    date: 'April 30, 2026',
    tag: 'Tour',
    title: 'Winnerman Muzik Announces "Winners World Tour 2026"',
    excerpt: 'Six artists. Fifteen cities. Three continents. The biggest tour in the label\'s history kicks off in August.',
    img: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=500&q=80',
  },
]

export default function News() {
  return (
    <section id="news" className="news">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Latest</span>
          <h2>News &amp; Updates</h2>
        </div>
        <div className="news-grid">
          {news.map(item => (
            <article className="news-card" key={item.id}>
              <div className="news-img-wrap">
                <img src={item.img} alt={item.title} loading="lazy" />
                <span className="news-tag">{item.tag}</span>
              </div>
              <div className="news-body">
                <span className="news-date">{item.date}</span>
                <h3>{item.title}</h3>
                <p>{item.excerpt}</p>
                <a href="#news" className="news-read-more">Read More →</a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

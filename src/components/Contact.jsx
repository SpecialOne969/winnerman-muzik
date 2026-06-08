import { useState } from 'react'
import '../styles/Contact.css'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = e => {
    e.preventDefault()
    setSent(true)
    setForm({ name: '', email: '', subject: '', message: '' })
  }

  return (
    <section id="contact" className="contact">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Get In Touch</span>
          <h2>Contact Winnerman Muzik</h2>
        </div>
        <div className="contact-grid">
          <div className="contact-info">
            <h3>Let's Work Together</h3>
            <p>
              Whether you're an artist looking to be signed, a brand seeking a partnership,
              or a fan wanting to connect — we'd love to hear from you.
            </p>
            <ul className="contact-details">
              <li>
                <span className="contact-icon">✉</span>
                <span>info@winnermanmuzik.com</span>
              </li>
              <li>
                <span className="contact-icon">📍</span>
                <span>Lagos, Nigeria</span>
              </li>
              <li>
                <span className="contact-icon">📞</span>
                <span>+234 800 WIN MUZIK</span>
              </li>
            </ul>
            <div className="contact-socials">
              {['Instagram', 'Twitter/X', 'YouTube', 'TikTok'].map(s => (
                <a key={s} href="#contact" className="social-pill">{s}</a>
              ))}
            </div>
          </div>
          <form className="contact-form" onSubmit={handleSubmit}>
            {sent && (
              <div className="form-success">
                Message sent! We'll get back to you soon.
              </div>
            )}
            <div className="form-row">
              <input
                name="name"
                placeholder="Your Name"
                value={form.name}
                onChange={handleChange}
                required
              />
              <input
                name="email"
                type="email"
                placeholder="Your Email"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>
            <input
              name="subject"
              placeholder="Subject"
              value={form.subject}
              onChange={handleChange}
              required
            />
            <textarea
              name="message"
              placeholder="Your Message"
              rows={5}
              value={form.message}
              onChange={handleChange}
              required
            />
            <button type="submit" className="btn btn-primary">Send Message</button>
          </form>
        </div>
      </div>
    </section>
  )
}

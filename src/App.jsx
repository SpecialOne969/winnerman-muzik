import './index.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Artists from './components/Artists'
import Releases from './components/Releases'
import Videos from './components/Videos'
import News from './components/News'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Artists />
      <Releases />
      <Videos />
      <News />
      <Contact />
      <Footer />
    </>
  )
}

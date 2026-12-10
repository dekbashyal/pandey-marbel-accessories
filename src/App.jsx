import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Offer from './components/Offer'
import About from './components/About'
import Gallery from './components/Gallery'
// import Team from './components/Team'
import Location from './components/Location'
import Contact from './components/Contact'
import Footer from './components/Footer'
import { useSmoothScroll } from './hooks/useSmoothScroll'

function App() {
  useSmoothScroll()

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Offer />
        <About />
        <Gallery />
        {/* <Team /> */}
        <Location />
        {/* <Contact /> */}
      </main>
      <Footer />
    </>
  )
}

export default App
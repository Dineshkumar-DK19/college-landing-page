import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import About from "./components/About"
import Departments from "./components/Departments"
import Facilities from "./components/Facilities"
import Events from "./components/Events"
import Gallery from "./components/Gallery"
import Contact from "./components/Contact"
import Footer from "./components/Footer"

function App() {
  return (
    <div className="font-sans">
      <Navbar />
      <Hero />
      <About />
      <Departments />
      <Facilities />
      <Events />
      <Gallery />
      <Contact />
      <Footer />
    </div>
  )
}

export default App
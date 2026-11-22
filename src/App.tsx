import Navbar from './components/Navbar'
import ScrollyCanvas from './components/ScrollyCanvas'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Skills from './components/Skills'
import About from './components/About'
import Footer from './components/Footer'

function App() {
  return (
    <main className="relative min-h-screen w-full bg-[#0b090a] selection:bg-[#f43f5e] selection:text-white">
      {/* Floating navigation header */}
      <Navbar />

      {/* Component 1 & 2: The 500vh Sticky Scroller Canvas & Parallax Overlay */}
      <ScrollyCanvas />

      {/* Content Section below the 500vh Scrollyteller */}
      <div className="relative z-20 bg-[#0b090a] bg-noise">
        {/* Component 3: Work Grid showcasing 3 Case Studies */}
        <Projects />

        {/* Professional Experience at JD Software Pvt. Ltd. */}
        <Experience />

        {/* Core Skills & Tools */}
        <Skills />

        {/* Professional Profile & About Janet T */}
        <About />

        {/* Footer */}
        <Footer />
      </div>
    </main>
  )
}

export default App

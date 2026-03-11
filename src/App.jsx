import { useEffect, useRef } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { motion, useScroll, useSpring } from 'framer-motion'
import HomePage from './Pages/HomePage'
import ParkPage from './Pages/ParkPage'
import GalleryPage from './Pages/GalleryPage'
import ContactPage from './Pages/ContactPage'
import ProgramPage from './Pages/ProgramPage'
import Navbar from './Components/Common/Navbar'
import Footer from './Components/Common/Footer'

// Custom cursor component
function CustomCursor() {
  const dotRef  = useRef(null)
  const ringRef = useRef(null)

  useEffect(() => {
    const dot  = dotRef.current
    const ring = ringRef.current

    // Raw mouse position (updated instantly)
    let mouseX = window.innerWidth  / 2
    let mouseY = window.innerHeight / 2

    // Separate lerp positions for dot and ring
    let dotX  = mouseX, dotY  = mouseY
    let ringX = mouseX, ringY = mouseY
    let animId

    const moveCursor = (e) => {
      mouseX = e.clientX
      mouseY = e.clientY
    }

    const animate = () => {
      // Dot follows almost instantly (0.55 lerp) — feels snappy but not janky
      dotX  += (mouseX - dotX)  * 0.55
      dotY  += (mouseY - dotY)  * 0.55

      // Ring follows with a soft lag (0.10 lerp) — creates the trailing effect
      ringX += (mouseX - ringX) * 0.10
      ringY += (mouseY - ringY) * 0.10

      // Use transform instead of left/top — GPU-accelerated, no layout thrash
      dot.style.transform  = `translate(${dotX}px, ${dotY}px)`
      ring.style.transform = `translate(${ringX}px, ${ringY}px)`

      animId = requestAnimationFrame(animate)
    }

    // Event delegation — works for all elements including dynamically rendered ones
    const onHover = (e) => {
      if (e.target.closest('a, button, [data-hover]')) {
        ring.style.width  = '56px'
        ring.style.height = '56px'
        ring.style.borderColor = 'var(--duck-teal, #4ecdc4)'
        dot.style.opacity = '0'
      }
    }
    const onLeave = (e) => {
      if (e.target.closest('a, button, [data-hover]')) {
        ring.style.width  = '36px'
        ring.style.height = '36px'
        ring.style.borderColor = 'var(--accent-gold, #c8a000)'
        dot.style.opacity = '1'
      }
    }

    document.addEventListener('mousemove', moveCursor, { passive: true })
    document.addEventListener('mouseover',  onHover)
    document.addEventListener('mouseout',   onLeave)

    animate()
    return () => {
      document.removeEventListener('mousemove', moveCursor)
      document.removeEventListener('mouseover',  onHover)
      document.removeEventListener('mouseout',   onLeave)
      cancelAnimationFrame(animId)
    }
  }, [])

  return (
    <>
      <div ref={dotRef} className="cursor-dot" />
      <div ref={ringRef} className="cursor-ring" />
      <style>{`
        * { cursor: none !important; }
        .cursor-dot {
          position: fixed;
          top: 0; left: 0;
          width: 6px; height: 6px;
          background: var(--accent-gold, #c8a000);
          border-radius: 50%;
          pointer-events: none;
          z-index: 99999;
          /* -50% centers the element on the cursor point */
          margin-left: -3px;
          margin-top: -3px;
          will-change: transform;
          transition: opacity 0.2s;
        }
        .cursor-ring {
          position: fixed;
          top: 0; left: 0;
          width: 36px; height: 36px;
          border: 1.5px solid var(--accent-gold, #c8a000);
          border-radius: 50%;
          pointer-events: none;
          z-index: 99998;
          /* -50% centers the ring on the cursor point */
          margin-left: -18px;
          margin-top: -18px;
          will-change: transform;
          transition: width 0.25s ease, height 0.25s ease,
                      margin 0.25s ease, border-color 0.25s ease,
                      opacity 0.2s;
        }
        /* Recenter margin when ring expands to 56px */
        .cursor-ring[style*="56px"] {
          margin-left: -28px;
          margin-top: -28px;
        }
      `}</style>
    </>
  )
}

// Scroll progress bar
function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30 })
  return <motion.div className="scroll-progress" style={{ scaleX }} />
}

function App() {
  return (
    <Router>
      <CustomCursor />
      <ScrollProgress />
      <div className="grain-overlay" style={{ animation: 'grain-anim 0.5s steps(2) infinite' }} />
      <Navbar />
      <Routes>
        <Route path="/"                   element={<HomePage />} />
        <Route path="/park"               element={<ParkPage />} />
        <Route path="/gallery"            element={<GalleryPage />} />
        <Route path="/contact"            element={<ContactPage />} />
        <Route path="/programs/:id"       element={<ProgramPage />} />
      </Routes>
      <Footer />
    </Router>
  )
}

export default App
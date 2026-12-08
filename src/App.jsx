import { useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import GreetingAnimation from './components/GreetingAnimation.jsx'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Timeline from './components/Timeline.jsx'
import Skills from './components/Skills.jsx'
import Projects from './components/Projects.jsx'
import Achievements from './components/Achievements.jsx'
import WhatIBring from './components/WhatIBring.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'

// Project detail pages
import AppGuardiaPage from './components/projects/AppGuardiaPage.jsx'
import SIHPage from './components/projects/SIHPage.jsx'
import PortfolioPage from './components/projects/PortfolioPage.jsx'

/**
 * PortfolioHome
 *
 * The main single-page portfolio layout.
 * Extracted as its own component so App stays clean.
 */
function PortfolioHome({ isDark, toggleDarkMode, greetingDone, setGreetingDone }) {
  return (
    <div className={isDark ? 'dark' : ''}>

      {/* Show greeting animation first; it calls onComplete when done */}
      {!greetingDone && (
        <GreetingAnimation onComplete={() => setGreetingDone(true)} />
      )}

      {/* Main site content — only visible after the greeting finishes */}
      {greetingDone && (
        <div className="relative bg-[#E8E1D5] dark:bg-[#192231] transition-colors duration-300 min-h-screen">

          {/* Subtle Architectural Grid Canvas */}
          <div className="bg-canvas"></div>

          {/* Main content wrapper with relative z-index to stay above canvas */}
          <div className="relative z-10">
            <Navbar isDark={isDark} onToggleDark={toggleDarkMode} />

            <main>
              <Hero />
              <About />
              <Timeline />
              <Skills />
              <Projects />
              <Achievements />
              <WhatIBring />
              <Contact />
            </main>

            <Footer />
          </div>
        </div>
      )}

    </div>
  )
}

/**
 * App
 *
 * Root component. Sets up:
 * - BrowserRouter for React Router
 * - Dark/light mode state
 * - Greeting animation state
 * - Routes for the main page and project detail pages
 */
function App() {
  // isDark controls dark/light mode for the whole app.
  // Default to true (dark mode) for the premium look.
  const [isDark, setIsDark] = useState(true)

  // greetingDone becomes true after the intro animation finishes.
  // Until then, the main content is hidden.
  const [greetingDone, setGreetingDone] = useState(false)

  // Sync 'dark' class onto <html> so body and body-level portals (tooltips) respond to theme
  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark)
  }, [isDark])

  // Toggle between dark and light mode
  function toggleDarkMode() {
    setIsDark((prev) => !prev)
  }

  return (
    <BrowserRouter>
      <Routes>
        {/* Main portfolio page */}
        <Route
          path="/"
          element={
            <PortfolioHome
              isDark={isDark}
              toggleDarkMode={toggleDarkMode}
              greetingDone={greetingDone}
              setGreetingDone={setGreetingDone}
            />
          }
        />

        {/* Project detail pages */}
        <Route
          path="/projects/appguardia"
          element={<div className={isDark ? 'dark' : ''}><AppGuardiaPage /></div>}
        />
        <Route
          path="/projects/sih-ai"
          element={<div className={isDark ? 'dark' : ''}><SIHPage /></div>}
        />
        <Route
          path="/projects/portfolio"
          element={<div className={isDark ? 'dark' : ''}><PortfolioPage /></div>}
        />
      </Routes>
    </BrowserRouter>
  )
}

export default App

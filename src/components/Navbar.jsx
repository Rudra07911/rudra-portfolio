import { useState, useEffect } from 'react'
import { HiOutlineSun, HiOutlineMoon, HiOutlineMenu, HiOutlineX } from 'react-icons/hi'

// Navigation links — single source of truth so adding a link is easy
const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Timeline', href: '#timeline' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
]

/**
 * Navbar
 *
 * Fixed top navigation bar with:
 * - Logo / name on the left (with scroll-triggered avatar)
 * - Nav links in the center (hidden on mobile)
 * - Dark mode toggle on the right
 * - Hamburger menu for mobile
 *
 * Props:
 *   isDark       — current dark mode state
 *   onToggleDark — function to flip the mode
 */
function Navbar({ isDark, onToggleDark }) {
  // Controls whether the mobile menu is open
  const [menuOpen, setMenuOpen] = useState(false)
  
  // Tracks if the user has scrolled past the Hero section completely
  const [isScrolled, setIsScrolled] = useState(false)
  const [scrollProgress, setScrollProgress] = useState(0)
  const [imgError, setImgError] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY
      // Trigger the profile image earlier for a smoother transition
      setIsScrolled(y > 150)

      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      const progress = docHeight > 0 ? Math.min(100, Math.max(0, (y / docHeight) * 100)) : 0
      setScrollProgress(progress)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    
    // Initial check
    handleScroll()
    
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  function closeMenu() {
    setMenuOpen(false)
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-[#E8E1D5]/85 dark:bg-[#192231]/85 backdrop-blur-md border-b border-stone-400/35 dark:border-sky-100/[0.08] transition-colors duration-300">
      <nav
        className={`w-full px-6 md:px-10 flex items-center justify-between transition-all duration-[250ms] ease-in-out ${
          isScrolled ? 'h-[64px]' : 'h-[76px]'
        }`}
        aria-label="Main navigation"
      >
        {/* Logo and Avatar */}
        <a
          href="#home"
          onClick={(e) => {
            const home = document.getElementById('home')
            if (home) {
              e.preventDefault()
              home.scrollIntoView({ behavior: 'smooth' })
            }
          }}
          className="flex items-center text-lg font-semibold text-gray-900 dark:text-white tracking-tight group cursor-pointer"
          aria-label="Home"
        >
          {/* Scroll-triggered Avatar Animation */}
          <div 
            className={`flex-shrink-0 overflow-hidden rounded-full border border-stone-400/50 dark:border-sky-100/15 bg-[#DDD4C5] dark:bg-[#202B3D] flex items-center justify-center transition-all duration-[250ms] ease-in-out origin-center ${
              isScrolled ? 'w-7 h-7 sm:w-8 sm:h-8 opacity-100 scale-100 mr-2.5 sm:mr-3' : 'w-0 h-0 opacity-0 scale-95 mr-0'
            }`}
            aria-hidden="true"
          >
            {imgError ? (
              <span className="text-[13px] font-bold text-zinc-400 dark:text-zinc-500 leading-none">R</span>
            ) : (
              <img
                src="/Rudra%20Mistry%20photo.jpeg"
                alt=""
                className="w-full h-full object-cover object-top"
                onError={() => setImgError(true)}
              />
            )}
          </div>
          
          <div className="flex flex-col justify-center overflow-hidden">
            <div className="flex items-center">
              {/* Name */}
              <span className={`whitespace-nowrap overflow-hidden transition-all duration-[250ms] ease-in-out origin-left max-w-[200px] opacity-100 scale-100 ${
                isScrolled ? 'text-base sm:text-lg' : 'text-lg'
              }`}>
                Rudra Mistry
              </span>

              {/* Subtitle */}
              <span className={`text-sm font-medium text-stone-600 dark:text-slate-400 whitespace-nowrap overflow-hidden transition-all duration-[250ms] ease-in-out origin-left flex items-center ${
                isScrolled 
                  ? 'max-w-0 opacity-0 scale-95 lg:max-w-[300px] lg:opacity-100 lg:scale-100' 
                  : 'max-w-0 opacity-0 scale-95'
              }`}>
                <span className="mx-2 text-gray-300 dark:text-gray-600">•</span>
                Computer Science Student
              </span>
            </div>
          </div>
        </a>

        {/* Right side: nav links + dark mode toggle + hamburger */}
        <div className="flex items-center gap-8">
          {/* Desktop nav links */}
          <ul className="hidden md:flex items-center gap-7" role="list">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-sm text-stone-600 dark:text-slate-300 hover:text-stone-950 dark:hover:text-white transition-colors duration-200"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            {/* Dark / Light toggle button */}
            <button
              onClick={onToggleDark}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              className="p-2 rounded-full text-stone-600 dark:text-slate-300 hover:bg-stone-300/40 dark:hover:bg-white/10 transition-colors duration-200"
            >
              {isDark ? (
                <HiOutlineSun className="w-5 h-5" />
              ) : (
                <HiOutlineMoon className="w-5 h-5" />
              )}
            </button>

            {/* Hamburger — visible only on mobile */}
            <button
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label="Toggle mobile menu"
              aria-expanded={menuOpen}
              className="md:hidden p-2 rounded-full text-stone-600 dark:text-slate-300 hover:bg-stone-300/40 dark:hover:bg-white/10 transition-colors duration-200"
            >
              {menuOpen ? (
                <HiOutlineX className="w-5 h-5" />
              ) : (
                <HiOutlineMenu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile dropdown menu */}
      {menuOpen && (
        <div className="md:hidden border-t border-stone-400/35 dark:border-sky-100/[0.08] bg-[#E8E1D5] dark:bg-[#192231] px-6 py-4">
          <ul className="flex flex-col gap-4" role="list">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={closeMenu}
                  className="block text-sm text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors duration-200"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Subtle reading progress hairline */}
      <div
        className="absolute bottom-0 left-0 h-[2px] bg-accent/80 transition-[width] duration-75 pointer-events-none"
        style={{ width: `${scrollProgress}%` }}
        aria-hidden="true"
      />
    </header>
  )
}

export default Navbar

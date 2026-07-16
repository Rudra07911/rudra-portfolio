import { useState, useRef, useEffect } from 'react'
import { createPortal } from 'react-dom'
import { HiOutlineArrowDown, HiOutlineExternalLink } from 'react-icons/hi'
import { FiGithub } from 'react-icons/fi'

// ── Tooltip layout constants ──────────────────────────────────────────────────
const TOOLTIP_W  = 260   // px — matches CSS width
const TOOLTIP_H  = 115   // px — estimated rendered height (title + 3 lines)
const GAP        = 14    // px — minimum space between tag edge and tooltip edge
const MARGIN     = 16    // px — minimum distance from any viewport edge

/**
 * computeTooltipPos
 *
 * Takes the tag pill's bounding rect and returns the { top, left } coords
 * (in viewport/fixed space) for the tooltip so it:
 *   1. Never overlaps the pill
 *   2. Stays fully inside the viewport
 *   3. Follows priority: above → below → right → left
 *
 * @param {DOMRect} rect  — pillRef.current.getBoundingClientRect()
 * @returns {{ top: number, left: number }}
 */
function computeTooltipPos(rect) {
  const vw = window.innerWidth
  const vh = window.innerHeight

  // Centre points of the pill
  const cx = rect.left + rect.width  / 2
  const cy = rect.top  + rect.height / 2

  // Clamp helpers — keep tooltip inside viewport with MARGIN on every side
  const clampX = (x) => Math.min(Math.max(x, MARGIN), vw - TOOLTIP_W - MARGIN)
  const clampY = (y) => Math.min(Math.max(y, MARGIN), vh - TOOLTIP_H - MARGIN)

  // 1. Above the pill
  if (rect.top - TOOLTIP_H - GAP >= MARGIN) {
    return {
      top:  rect.top - TOOLTIP_H - GAP,
      left: clampX(cx - TOOLTIP_W / 2),
    }
  }

  // 2. Below the pill
  if (rect.bottom + TOOLTIP_H + GAP <= vh - MARGIN) {
    return {
      top:  rect.bottom + GAP,
      left: clampX(cx - TOOLTIP_W / 2),
    }
  }

  // 3. Right of the pill
  if (rect.right + TOOLTIP_W + GAP <= vw - MARGIN) {
    return {
      top:  clampY(cy - TOOLTIP_H / 2),
      left: rect.right + GAP,
    }
  }

  // 4. Left of the pill (fallback)
  return {
    top:  clampY(cy - TOOLTIP_H / 2),
    left: Math.max(rect.left - TOOLTIP_W - GAP, MARGIN),
  }
}

/**
 * FloatingTag
 *
 * Renders a floating pill label around the profile photo.
 * The tooltip is rendered via React Portal directly into document.body
 * so it is NEVER clipped or hidden by any parent stacking context.
 * Position is computed at show-time using getBoundingClientRect.
 *
 * Desktop: hover to show / mouse-leave to hide.
 * Mobile:  tap to show / tap outside to hide.
 *
 * Props:
 *   label       — emoji + text shown on the pill
 *   title       — bold heading inside the tooltip
 *   description — 2–3 line evidence-based explanation
 *   icon        — emoji for the tooltip header
 *   className   — ft1–ft5 for absolute positioning inside hero-photo-wrap
 */
function FloatingTag({ label, title, description, icon, className }) {
  const [visible, setVisible] = useState(false)
  const [pos, setPos]         = useState({ top: 0, left: 0 })
  const pillRef = useRef(null)

  function show() {
    if (!pillRef.current) return
    setPos(computeTooltipPos(pillRef.current.getBoundingClientRect()))
    setVisible(true)
  }

  function hide() {
    setVisible(false)
  }

  // Close when tapping/clicking anywhere outside the pill (mobile support)
  useEffect(() => {
    if (!visible) return
    function onOutside(e) {
      if (pillRef.current && !pillRef.current.contains(e.target)) {
        setVisible(false)
      }
    }
    document.addEventListener('pointerdown', onOutside)
    return () => document.removeEventListener('pointerdown', onOutside)
  }, [visible])

  return (
    // Wrapper — holds position:absolute + float animation (ft1–ft5 classes)
    <div className={`floating-tag-wrap ${className}`}>

      {/* The visible pill */}
      <div
        ref={pillRef}
        className="ft-pill"
        onMouseEnter={show}
        onMouseLeave={hide}
        onClick={() => (visible ? hide() : show())}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => e.key === 'Enter' && (visible ? hide() : show())}
        aria-expanded={visible}
        aria-label={title}
      >
        {label}
      </div>

      {/*
        Portal tooltip — injected at document.body.
        Uses position:fixed + z-index:99999 so it is above EVERYTHING
        including other floating tags, the photo ring, the glow, and any
        stacking context inside .hero-photo-wrap.
      */}
      {visible && createPortal(
        <div
          className="ft-tooltip-portal"
          style={{ top: pos.top, left: pos.left }}
          role="tooltip"
          aria-live="polite"
        >
          <div className="ft-tooltip-header">
            <span className="ft-tooltip-icon" aria-hidden="true">{icon}</span>
            <span className="ft-tooltip-title">{title}</span>
          </div>
          <p className="ft-tooltip-desc">{description}</p>
        </div>,
        document.body
      )}

    </div>
  )
}

/**
 * Hero
 *
 * The first section a visitor sees.
 */
function Hero() {
  /*
   * 5 floating tags.
   * Positions chosen so right-side tags (ft1, ft2, ft3) and left-side
   * tags (ft4, ft5) have generous vertical spacing between each other,
   * giving portal tooltips room to render without covering other pills.
   */
  const floatingTags = [
    {
      label: '🤖 AI',
      title: 'AI-Assisted Development',
      description:
        'I use AI as a development partner to accelerate projects while taking time to understand the architecture, technologies, and implementation behind the code.',
      icon: '🤖',
      className: 'ft1',
    },
    {
      label: '🔥 Firebase',
      title: 'Firebase',
      description:
        'Integrated Firebase Authentication and Cloud Database into practical applications to support secure login and real-time data synchronization.',
      icon: '🔥',
      className: 'ft2',
    },
    {
      label: '⚡ Quick Learner',
      title: 'Quick Learner',
      description:
        'Built practical projects using modern tools like Firebase, Google AI Studio, and Antigravity by picking up new technologies and applying them quickly.',
      icon: '⚡',
      className: 'ft3',
    },
    {
      label: '🤝 Team Player',
      title: 'Team Player',
      description:
        'Worked on academic and hackathon projects while valuing collaboration, communication, and helping teammates achieve shared goals.',
      icon: '🤝',
      className: 'ft4',
    },
    {
      label: '🎯 Professionalism',
      title: 'Professionalism',
      description:
        'Represented my school in presentation competitions and always focus on structured, respectful, professional communication while working on projects.',
      icon: '🎯',
      className: 'ft5',
    },
  ]

  return (
    <section
      id="home"
      className="min-h-screen flex items-center section-padding pt-28"
      aria-label="Introduction"
    >
      <div className="max-w-5xl mx-auto w-full">
        <div className="flex flex-col-reverse md:flex-row items-center gap-12 md:gap-16">

          {/* ── Text Content ── */}
          <div className="flex-1 text-center md:text-left">
            <p className="text-sm font-medium text-accent mb-3 tracking-wide uppercase">
              Portfolio
            </p>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white leading-tight tracking-tight mb-4">
              Hi, I'm Rudra.
            </h1>

            <p className="text-lg md:text-xl text-gray-500 dark:text-gray-400 font-medium mb-6">
              Second Year B.Sc. Computer Science Student
            </p>

            <p className="text-base text-gray-600 dark:text-gray-400 leading-relaxed max-w-xl mb-8">
              I enjoy building practical software, exploring artificial intelligence, and
              continuously improving my technical skills through real-world projects. I value
              professionalism, teamwork, and continuous learning.
            </p>

            <div className="flex flex-wrap justify-center md:justify-start gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-gray-900 dark:bg-white text-white dark:text-gray-900 text-sm font-medium rounded-full hover:opacity-80 transition-opacity duration-200"
              >
                View Projects
                <HiOutlineArrowDown className="w-4 h-4" />
              </a>

              {/* Updated to link to the new resume PDF */}
              <a
                href="/Rudra_Mistry_Resume.pdf"
                download="Rudra_Mistry_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 border border-gray-300 dark:border-white/20 text-gray-700 dark:text-gray-200 text-sm font-medium rounded-full hover:bg-gray-50 dark:hover:bg-white/10 transition-colors duration-200"
                aria-label="Download resume (PDF)"
              >
                Download Resume
                <HiOutlineExternalLink className="w-4 h-4" />
              </a>

              <a
                href="https://github.com/Rudra07911"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 border border-gray-300 dark:border-white/20 text-gray-700 dark:text-gray-200 text-sm font-medium rounded-full hover:bg-gray-50 dark:hover:bg-white/10 transition-colors duration-200"
                aria-label="Visit GitHub profile (opens in new tab)"
              >
                <FiGithub className="w-4 h-4" />
                GitHub
              </a>
            </div>
          </div>

          {/* ── Profile Photo ── */}
          <div className="flex-shrink-0 mt-8 md:mt-0">
            <div className="hero-photo-wrap mx-auto">
              <div className="hero-photo-glow"></div>
              <div className="hero-photo-ring"></div>

              <div className="hero-photo bg-gray-100 dark:bg-transparent">
                <img
                  src="/rudra.jpg"
                  alt="Rudra — Developer"
                  className="w-full h-full object-cover"
                  data-step="0"
                  data-src1="/@fs/C:/Users/Rudra/.gemini/antigravity-ide/brain/d539deca-2374-4556-81b5-4f0b020bd6f9/rudra_profile_1784050099157.png"
                  data-src2="/@fs/C:/Users/Rudra/.gemini/antigravity-ide/brain/d539deca-2374-4556-81b5-4f0b020bd6f9/media__1784049565671.jpg"
                  onError={(e) => {
                    const step = parseInt(e.target.dataset.step || '0') + 1
                    e.target.dataset.step = step.toString()
                    if (step === 1 && e.target.dataset.src1) {
                      e.target.src = e.target.dataset.src1
                    } else if (step === 2 && e.target.dataset.src2) {
                      e.target.src = e.target.dataset.src2
                    } else {
                      e.target.style.display = 'none'
                      e.target.parentElement.classList.add('flex', 'items-center', 'justify-center', 'bg-gray-100', 'dark:bg-white/5')
                      e.target.parentElement.innerHTML =
                        '<span class="text-5xl font-bold text-gray-300 dark:text-gray-600">R</span>'
                    }
                  }}
                />
              </div>

              {/* 5 floating tags — tooltips rendered via portal at body level */}
              {floatingTags.map((tag) => (
                <FloatingTag
                  key={tag.className}
                  label={tag.label}
                  title={tag.title}
                  description={tag.description}
                  icon={tag.icon}
                  className={tag.className}
                />
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}

export default Hero

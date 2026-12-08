import React, { useEffect, useRef, useState } from 'react'
import timeline from '../data/timeline.js'
import SectionHeading from './SectionHeading.jsx'

/**
 * CarIcon
 * A top-down view of a basic car, pointing to the right (0 degrees).
 * Used for animating along the timeline path.
 */
const CarIcon = () => (
  <svg width="24" height="14" viewBox="0 0 24 14" className="text-accent drop-shadow-md">
    {/* Body */}
    <rect x="1" y="1" width="22" height="12" rx="3" fill="currentColor" />
    {/* Windshield (Front is right) */}
    <path d="M 16 2 L 19 3 L 19 11 L 16 12 Z" fill="#111827" opacity="0.8" />
    {/* Rear window */}
    <path d="M 6 2 L 3 3 L 3 11 L 6 12 Z" fill="#111827" opacity="0.8" />
    {/* Roof */}
    <rect x="6" y="2" width="10" height="10" rx="2" fill="white" opacity="0.2" />
    {/* Headlights */}
    <rect x="21" y="2" width="2" height="2" rx="1" fill="#FCD34D" />
    <rect x="21" y="10" width="2" height="2" rx="1" fill="#FCD34D" />
  </svg>
)

/**
 * Timeline
 *
 * Vertical timeline with a continuous, alternating left-aligned path and an animated car.
 * Now supports 6 milestones (extended SVG path).
 * Data comes from src/data/timeline.js.
 */
function Timeline() {
  const [isInView, setIsInView] = useState(false)
  const sectionRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting)
      },
      { threshold: 0.1 } // Triggers when 10% of the timeline is in viewport
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current)
      }
    }
  }, [])

  // Extended SVG path for 6 nodes at 220px spacing (desktop)
  const desktopPath = "M 32 110 C 32 220, 72 220, 72 330 C 72 440, 32 440, 32 550 C 32 660, 72 660, 72 770 C 72 880, 32 880, 32 990 C 32 1100, 72 1100, 72 1210"
  // Extended SVG path for 6 nodes at 180px spacing (mobile)
  const mobilePath = "M 32 90 C 32 180, 72 180, 72 270 C 72 360, 32 360, 32 450 C 32 540, 72 540, 72 630 C 72 720, 32 720, 32 810 C 32 900, 72 900, 72 990"

  return (
    <section
      id="timeline"
      className={`section-padding ${isInView ? 'is-in-view' : ''}`}
      aria-label="Timeline of milestones"
      ref={sectionRef}
    >
      <div className="max-w-4xl mx-auto">
        <SectionHeading
          number="02"
          title="My Journey"
          subtitle="Key milestones in my education and development."
        />

        <div className="relative w-full">
          {/* Continuous SVG Background Track */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none z-0" xmlns="http://www.w3.org/2000/svg">
            {/* Desktop Track */}
            <path d={desktopPath} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="hidden md:block text-stone-400/50 dark:text-white/10" />
            <path d={desktopPath} fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" pathLength="100" strokeDasharray="100" strokeDashoffset="100" className="hidden md:block text-accent timeline-trail" />

            {/* Mobile Track */}
            <path d={mobilePath} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="md:hidden text-stone-400/50 dark:text-white/10" />
            <path d={mobilePath} fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" pathLength="100" strokeDasharray="100" strokeDashoffset="100" className="md:hidden text-accent timeline-trail" />
          </svg>

          {/* Animated Car (Desktop) */}
          <div
            className="hidden md:flex absolute top-0 left-0 z-20 bike-rider items-center justify-center"
            style={{
              offsetPath: `path('${desktopPath}')`,
              offsetRotate: 'auto',
              offsetAnchor: 'center'
            }}
          >
            <CarIcon />
          </div>

          {/* Animated Car (Mobile) */}
          <div
            className="flex md:hidden absolute top-0 left-0 z-20 bike-rider items-center justify-center"
            style={{
              offsetPath: `path('${mobilePath}')`,
              offsetRotate: 'auto',
              offsetAnchor: 'center'
            }}
          >
            <CarIcon />
          </div>

          {/* Timeline Nodes */}
          <div className="flex flex-col relative z-10">
            {timeline.map((item, index) => {
              // Nodes alternate x-position matching the curve peaks (32px and 72px)
              const isLeft = index % 2 === 0
              return (
                <div key={item.id} className="relative w-full h-[180px] md:h-[220px] flex items-center">

                  {/* Glowing Dot */}
                  <div
                    className={`absolute top-1/2 w-3 h-3 md:w-4 md:h-4 bg-accent rounded-full z-10 timeline-dot dot-pulse-${index}`}
                    style={{ left: isLeft ? '32px' : '72px', transform: 'translate(-50%, -50%)' }}
                  />

                  {/* Node Content */}
                  <div className="absolute left-[100px] md:left-[120px] right-4 top-1/2 -translate-y-1/2">
                    {/* Year badge — bold and prominent for immediate readability */}
                    <span className="inline-block text-sm font-extrabold text-accent bg-accent/10 dark:bg-accent/15 px-4 py-1.5 rounded-full mb-2.5 border border-accent/25 tracking-wider">
                      {item.year}
                    </span>
                    <h3 className="text-sm md:text-lg font-semibold text-gray-900 dark:text-white mb-1 md:mb-2">
                      {item.title}
                    </h3>
                    <p className="text-[11px] md:text-sm text-stone-600 dark:text-slate-300 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Timeline

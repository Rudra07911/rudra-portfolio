import React, { useState, useEffect, useRef } from 'react'
import greetings from '../data/greetings'

/**
 * GreetingAnimation
 *
 * Shows an Apple-style sequence of multilingual greetings, ending with "Hi, I'm Rudra."
 *
 * Props:
 *   onComplete — called when the animation finishes or is skipped
 */
function GreetingAnimation({ onComplete }) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [visible, setVisible] = useState(true)
  const [showFinal, setShowFinal] = useState(false)
  const skipped = useRef(false)

  useEffect(() => {
    if (skipped.current) return;

    if (currentIndex < greetings.length) {
      // Slower, softer fade out
      const fadeOutTimer = setTimeout(() => {
        if (!skipped.current) setVisible(false)
      }, 900)

      // Longer pause before next word
      const nextTimer = setTimeout(() => {
        if (!skipped.current) {
          setCurrentIndex((prev) => prev + 1)
          setVisible(true)
        }
      }, 1400)

      return () => {
        clearTimeout(fadeOutTimer)
        clearTimeout(nextTimer)
      }
    } else {
      setShowFinal(true)
      const doneTimer = setTimeout(() => {
        if (!skipped.current) onComplete()
      }, 2000)
      return () => clearTimeout(doneTimer)
    }
  }, [currentIndex, onComplete])

  const handleSkip = () => {
    skipped.current = true;
    setVisible(false);
    setTimeout(() => {
      onComplete();
    }, 700); // Wait for the soft fade-out before unmounting
  }

  return (
    <div className="fixed inset-0 flex flex-col items-center justify-between bg-[#E8E1D5] dark:bg-[#192231] z-50 transition-colors duration-700">
      
      {/* Spacer to push content to exact center */}
      <div className="flex-1"></div>

      <p
        className="text-4xl md:text-6xl font-semibold text-[#1E1D1A] dark:text-[#EDEAE2] tracking-tight transition-all duration-700 ease-in-out text-center px-4"
        style={{
          opacity: visible ? 1 : 0,
          transform: visible ? 'scale(1)' : 'scale(0.95)',
          filter: visible ? 'blur(0px)' : 'blur(4px)',
        }}
      >
        {showFinal ? "Hi, I'm Rudra." : greetings[currentIndex]}
      </p>

      {/* Skip Button Container */}
      <div className="flex-1 flex items-end pb-16 transition-opacity duration-700" style={{ opacity: visible && !showFinal ? 0.3 : 0 }}>
        {!showFinal && (
          <button 
            onClick={handleSkip}
            className="group flex flex-col items-center gap-2 hover:opacity-100 transition-opacity"
            aria-label="Skip introduction"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" className="text-gray-600 dark:text-gray-400 group-hover:text-gray-900 dark:group-hover:text-white transition-colors">
              <path d="M8 5v14l11-7z" />
            </svg>
          </button>
        )}
      </div>

    </div>
  )
}

export default GreetingAnimation

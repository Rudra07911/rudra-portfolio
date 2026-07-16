import { Link } from 'react-router-dom'
import { HiOutlineArrowLeft, HiOutlineLockClosed } from 'react-icons/hi'

/**
 * SectionBlock
 *
 * Reusable section block for the project detail page.
 *
 * Props:
 *   title    — section heading
 *   children — content
 */
function SectionBlock({ title, children }) {
  return (
    <div className="glass-card p-7 mb-6">
      <h2 className="text-base font-semibold text-gray-900 dark:text-white mb-3 uppercase tracking-wider text-sm">
        {title}
      </h2>
      <div className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
        {children}
      </div>
    </div>
  )
}

/**
 * SIHPage
 *
 * Full project detail page for the SIH AI Prototype.
 * Route: /projects/sih-ai
 */
function SIHPage() {
  const tech = ['Python', 'OpenCV', 'NumPy', 'Matplotlib']

  const features = [
    'Detects hand-drawn Kolam patterns from images',
    'Extracts the underlying dot-grid structure',
    'Skeletonizes the drawing using morphological operations',
    'Digitally recreates the Kolam with animated rendering',
    'Works with scanned or photographed Kolam sketches',
  ]

  const challenges = [
    'Handling variation in hand-drawn input quality (lighting, line thickness)',
    'Accurately detecting dot positions in noisy images',
    'Skeletonization without losing structural accuracy',
    'Making the recreation visually faithful to the original drawing',
  ]

  const learned = [
    'Core computer vision concepts: thresholding, contour detection, morphological transforms',
    'How to structure a Python image processing pipeline cleanly',
    'Working under hackathon time constraints and prototyping rapidly',
    'Translating a complex visual problem into concrete algorithmic steps',
  ]

  return (
    <div className="min-h-screen bg-[#f2e9d0] dark:bg-[#080c14] transition-colors duration-300">
      <div className="max-w-3xl mx-auto px-6 py-16">

        {/* Back navigation */}
        <Link
          to="/#projects"
          className="inline-flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 hover:text-accent transition-colors mb-10"
        >
          <HiOutlineArrowLeft className="w-4 h-4" />
          Back to Portfolio
        </Link>

        {/* Hero area */}
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-3">
            <span className="text-xs font-semibold text-accent bg-blue-50 dark:bg-blue-950/50 px-3 py-1 rounded-full border border-blue-100 dark:border-blue-900 tracking-wide">
              AI / Computer Vision
            </span>
            <span className="inline-flex items-center gap-1 text-xs font-medium text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-white/10 px-2.5 py-1 rounded-full">
              <HiOutlineLockClosed className="w-3 h-3" />
              Source Code: Private
            </span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-3">
            SIH AI Prototype
          </h1>
          <p className="text-base text-gray-500 dark:text-gray-400">
            A computer vision prototype developed for Smart India Hackathon that digitally recreates hand-drawn Kolam patterns.
          </p>
        </div>

        {/* Sections */}
        <SectionBlock title="Project Overview">
          <p>
            This prototype was built for Smart India Hackathon. It takes a photograph or scan of a hand-drawn
            Kolam (a traditional Indian art form made with dots and lines) and digitally recreates it with
            accurate structure and animated rendering.
          </p>
        </SectionBlock>

        <SectionBlock title="Problem Statement">
          <p>
            Kolam patterns are a significant part of Indian cultural heritage, traditionally drawn by hand.
            There was no reliable way to digitize or preserve these patterns programmatically. The challenge
            was to create a system that could recognize and digitally reproduce them from raw hand-drawn input.
          </p>
        </SectionBlock>

        <SectionBlock title="Solution">
          <p>
            The prototype uses a multi-step image processing pipeline built with Python and OpenCV. It first
            detects the Kolam from an image, extracts the dot-grid structure underlying the pattern,
            applies skeletonization to isolate the line structure, and then renders the result digitally
            using Matplotlib with smooth animated output.
          </p>
        </SectionBlock>

        <SectionBlock title="Key Features">
          <ul className="space-y-2">
            {features.map((f) => (
              <li key={f} className="flex items-start gap-2">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0" />
                {f}
              </li>
            ))}
          </ul>
        </SectionBlock>

        <SectionBlock title="Technologies Used">
          <div className="flex flex-wrap gap-2">
            {tech.map((t) => (
              <span
                key={t}
                className="text-xs font-medium bg-gray-100 dark:bg-white/10 text-gray-700 dark:text-gray-200 px-3 py-1.5 rounded-full"
              >
                {t}
              </span>
            ))}
          </div>
        </SectionBlock>

        <SectionBlock title="Challenges Faced">
          <ul className="space-y-2">
            {challenges.map((c) => (
              <li key={c} className="flex items-start gap-2">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-gray-400 flex-shrink-0" />
                {c}
              </li>
            ))}
          </ul>
        </SectionBlock>

        <SectionBlock title="What I Learned">
          <ul className="space-y-2">
            {learned.map((l) => (
              <li key={l} className="flex items-start gap-2">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0" />
                {l}
              </li>
            ))}
          </ul>
        </SectionBlock>

        <SectionBlock title="Project Status">
          <p>
            The prototype successfully demonstrated the core concept during the hackathon. The source code
            is private. Future work would focus on improving accuracy on lower-quality images and expanding
            support for more complex Kolam patterns.
          </p>
        </SectionBlock>

      </div>
    </div>
  )
}

export default SIHPage

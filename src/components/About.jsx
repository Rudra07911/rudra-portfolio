import SectionHeading from './SectionHeading.jsx'

/**
 * About
 *
 * A professional bio section describing who Rudra is,
 * what he works on, and what he values.
 */
function About() {
  // Values displayed in the right card.
  // Kept as an array so they're easy to update.
  const values = [
    'Solving real-world problems through software',
    'AI-assisted development & modern tooling',
    'Writing clean, maintainable code',
    'Continuous learning & skill growth',
    'Collaboration and professional communication',
    'Delivering practical, usable solutions',
  ]

  return (
    <section
      id="about"
      className="section-padding bg-[#ebdcb9] dark:bg-gray-900/50"
      aria-label="About me"
    >
      <div className="max-w-5xl mx-auto">
        <SectionHeading
          title="About Me"
          subtitle="A quick introduction to who I am and what drives me."
        />

        <div className="grid md:grid-cols-2 gap-8">

          {/* Left — main bio */}
          <div className="glass-card p-8">
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-base mb-4">
              I am a second-year B.Sc. Computer Science student with a genuine interest in
              building software that addresses{' '}
              <strong className="text-gray-900 dark:text-white font-medium">
                real-world problems
              </strong>
              . My focus is not on academic exercises — I want to build things people can
              actually use.
            </p>
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-base mb-4">
              I work with{' '}
              <strong className="text-gray-900 dark:text-white font-medium">
                AI-assisted development tools
              </strong>{' '}
              to move faster, think more clearly, and produce higher-quality code. I see AI
              as a professional tool — not a shortcut, but a force multiplier.
            </p>
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-base">
              I believe good engineering requires{' '}
              <strong className="text-gray-900 dark:text-white font-medium">
                teamwork, clarity, and responsibility
              </strong>
              . I approach every project with a structured mindset, a commitment to quality,
              and a willingness to keep learning.
            </p>
          </div>

          {/* Right — values list */}
          <div className="glass-card p-8">
            <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-5">
              What I Value
            </h3>
            <ul className="space-y-3">
              {values.map((value) => (
                <li
                  key={value}
                  className="flex items-start gap-3 text-sm text-gray-600 dark:text-gray-300"
                >
                  {/* Accent dot indicator */}
                  <span
                    className="mt-1.5 w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0"
                    aria-hidden="true"
                  />
                  {value}
                </li>
              ))}
            </ul>
          </div>

        </div>
      </div>
    </section>
  )
}

export default About

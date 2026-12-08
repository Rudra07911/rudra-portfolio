import SectionHeading from './SectionHeading.jsx'
import { HiOutlineCheck } from 'react-icons/hi'

// What Rudra brings to a team — a simple data array
// so the list is easy to update without touching JSX
const qualities = [
  'Professional work ethic and reliability',
  'Organised development approach',
  'Quick learner who adapts to new technologies',
  'Problem-solving mindset',
  'Clear and respectful communication',
  'Responsible ownership of tasks',
  'Genuine interest in learning modern technologies',
]

/**
 * WhatIBring
 *
 * A concise section showcasing the soft skills and
 * professional qualities Rudra brings to a team.
 */
function WhatIBring() {
  return (
    <section
      id="what-i-bring"
      className="section-padding"
      aria-label="What I bring to a team"
    >
      <div className="max-w-5xl mx-auto">
        <SectionHeading
          number="06"
          title="What I Bring to a Team"
          subtitle="Technical skills matter — but so does how you work with people."
        />

        <div className="glass-card p-8 max-w-2xl hover-lift">
          <ul className="space-y-4">
            {qualities.map((quality) => (
              <li
                key={quality}
                className="flex items-start gap-3 text-sm text-gray-700 dark:text-gray-300"
              >
                {/* Checkmark icon */}
                <span
                  className="mt-0.5 flex-shrink-0 w-5 h-5 rounded-full bg-accent/10 dark:bg-accent/15 flex items-center justify-center"
                  aria-hidden="true"
                >
                  <HiOutlineCheck className="w-3 h-3 text-accent" />
                </span>
                {quality}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

export default WhatIBring

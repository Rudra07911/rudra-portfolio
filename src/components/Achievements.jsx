import SectionHeading from './SectionHeading.jsx'
import { HiOutlineStar } from 'react-icons/hi'

/**
 * Achievements
 *
 * Highlights academic and extra-curricular achievements.
 * Focuses on communication, presentation, and professionalism.
 */
function Achievements() {
  return (
    <section
      id="achievements"
      className="section-padding bg-[#DDD4C5]/85 dark:bg-[#202B3D]/90 border-y border-stone-400/35 dark:border-sky-100/[0.06]"
      aria-label="Achievements"
    >
      <div className="max-w-5xl mx-auto">
        <SectionHeading
          number="05"
          title="Achievements"
          subtitle="Beyond academics — real-world recognition."
        />

        {/* Single achievement card */}
        <div className="glass-card p-8 max-w-2xl hover-lift">

          {/* Icon + Title row */}
          <div className="flex items-start gap-4">
            <div className="p-2.5 bg-accent/10 dark:bg-accent/15 rounded-xl flex-shrink-0">
              <HiOutlineStar
                className="w-5 h-5 text-accent"
                aria-hidden="true"
              />
            </div>

            <div>
              <h3 className="text-base font-semibold text-gray-900 dark:text-white mb-2">
                State &amp; National Level Presentation Competitions
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed mb-5">
                Represented my school at both State and National level presentation competitions.
                These experiences strengthened my ability to communicate technical ideas clearly,
                present with confidence, and maintain a professional approach under pressure.
              </p>

              {/* Highlight tags */}
              <div className="flex flex-wrap gap-2">
                {['Communication', 'Presentation', 'Professionalism'].map((tag) => (
                  <span
                    key={tag}
                    className="text-xs font-medium text-accent bg-accent/10 dark:bg-accent/15 px-2.5 py-1 rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}

export default Achievements

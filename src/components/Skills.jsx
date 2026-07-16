import skills from '../data/skills.js'
import SectionHeading from './SectionHeading.jsx'

/**
 * SkillBadge
 *
 * A small pill/badge for a single skill.
 * Accepts a colour variant for visual grouping.
 *
 * Props:
 *   name    — skill label
 *   variant — 'primary' | 'secondary' | 'outline'
 */
function SkillBadge({ name, variant }) {
  // Map variant to Tailwind classes
  const variants = {
    primary:
      'bg-gray-900 dark:bg-white text-white dark:text-gray-900',
    secondary:
      'bg-gray-100 dark:bg-white/10 text-gray-700 dark:text-gray-200',
    outline:
      'border border-gray-300 dark:border-white/20 text-gray-600 dark:text-gray-300',
  }

  return (
    <span
      className={`inline-block text-xs font-medium px-3 py-1.5 rounded-full ${variants[variant]}`}
    >
      {name}
    </span>
  )
}

/**
 * SkillGroup
 *
 * Renders a labelled group of skill badges inside a card.
 *
 * Props:
 *   title   — group heading (e.g. "Programming Languages")
 *   items   — array of skill name strings
 *   variant — badge colour variant
 */
function SkillGroup({ title, items, variant }) {
  return (
    <div className="glass-card p-6 hover-lift">
      <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-4">
        {title}
      </h3>
      <div className="flex flex-wrap gap-2">
        {items.map((skill) => (
          <SkillBadge key={skill} name={skill} variant={variant} />
        ))}
      </div>
    </div>
  )
}

/**
 * Skills
 *
 * Four-card grid of skill groups, each representing a professional category.
 * Data sourced from src/data/skills.js.
 */
function Skills() {
  return (
    <section
      id="skills"
      className="section-padding bg-[#ebdcb9] dark:bg-gray-900/50"
      aria-label="Skills"
    >
      <div className="max-w-5xl mx-auto">
        <SectionHeading
          title="Technical Skills"
          subtitle="Languages, tools, and concepts I work with."
        />

        {/* 2×2 grid on larger screens, single column on mobile */}
        <div className="grid sm:grid-cols-2 gap-5">
          <SkillGroup
            title="Programming Languages"
            items={skills.languages}
            variant="primary"
          />
          <SkillGroup
            title="Database & Cloud"
            items={skills.databaseCloud}
            variant="secondary"
          />
          <SkillGroup
            title="Development Tools"
            items={skills.tools}
            variant="secondary"
          />
          <SkillGroup
            title="Core Computer Science"
            items={skills.corecs}
            variant="outline"
          />
        </div>
      </div>
    </section>
  )
}

export default Skills

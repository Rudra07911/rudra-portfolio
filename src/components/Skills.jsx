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
      'bg-[#1E1D1A] dark:bg-[#EDEAE2] text-[#E8E1D5] dark:text-[#192231]',
    secondary:
      'bg-[#E4DDD0] dark:bg-white/10 text-stone-800 dark:text-slate-200 border border-stone-400/30 dark:border-white/[0.06]',
    outline:
      'border border-stone-400/60 dark:border-white/20 text-stone-700 dark:text-slate-300',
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
      <h3 className="text-sm font-semibold text-stone-600 dark:text-slate-400 uppercase tracking-wider mb-4">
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
      className="section-padding bg-[#DDD4C5]/85 dark:bg-[#202B3D]/90 border-y border-stone-400/35 dark:border-sky-100/[0.06]"
      aria-label="Skills"
    >
      <div className="max-w-5xl mx-auto">
        <SectionHeading
          number="03"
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

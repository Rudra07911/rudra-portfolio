import { Link } from 'react-router-dom'
import projects from '../data/projects.js'
import SectionHeading from './SectionHeading.jsx'
import { HiOutlineLockClosed, HiOutlineArrowRight } from 'react-icons/hi'

/**
 * TechBadge
 *
 * Small grey badge for a single technology name.
 *
 * Props:
 *   name — technology label
 */
function TechBadge({ name }) {
  return (
    <span className="text-xs font-medium bg-[#E4DDD0] dark:bg-white/10 text-stone-700 dark:text-slate-300 border border-stone-400/25 dark:border-white/[0.06] px-2.5 py-1 rounded-full">
      {name}
    </span>
  )
}

/**
 * ProjectCard
 *
 * Card for a single project with title, description, tech badges,
 * optional private badge, and a "Project Details" link.
 * Uses React Router's Link for navigation to detail pages.
 *
 * Props:
 *   project — one project data object from projects.js
 */
function ProjectCard({ project }) {
  return (
    <article className="glass-card p-7 hover-lift flex flex-col gap-5">

      {/* Header: title + private badge */}
      <div className="flex items-start justify-between gap-4">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
          {project.title}
        </h3>

        {/* Private repo indicator */}
        {project.isPrivate && (
          <span className="inline-flex items-center gap-1 text-xs font-medium text-stone-600 dark:text-slate-300 bg-[#E4DDD0] dark:bg-white/10 px-2.5 py-1 rounded-full flex-shrink-0">
            <HiOutlineLockClosed className="w-3 h-3" aria-hidden="true" />
            Private
          </span>
        )}
      </div>

      {/* Description */}
      <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed flex-1">
        {project.description}
      </p>

      {/* Tech stack badges */}
      <div className="flex flex-wrap gap-2">
        {project.tech.map((name) => (
          <TechBadge key={name} name={name} />
        ))}
      </div>

      {/* React Router link to the project detail page */}
      <Link
        to={project.detailsLink}
        className="inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:opacity-70 transition-opacity duration-200 self-start"
        aria-label={`View details for ${project.title}`}
      >
        Project Details
        <HiOutlineArrowRight className="w-4 h-4" aria-hidden="true" />
      </Link>

    </article>
  )
}

/**
 * Projects
 *
 * Grid of project cards.
 * Data sourced from src/data/projects.js.
 */
function Projects() {
  return (
    <section
      id="projects"
      className="section-padding"
      aria-label="Featured projects"
    >
      <div className="max-w-5xl mx-auto">
        <SectionHeading
          number="04"
          title="Featured Projects"
          subtitle="Real software built for real use cases."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects

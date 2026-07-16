import { Link } from 'react-router-dom'
import { HiOutlineArrowLeft, HiOutlineExternalLink } from 'react-icons/hi'
import { FiGithub } from 'react-icons/fi'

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
 * PortfolioPage
 *
 * Full project detail page for this portfolio itself.
 * Route: /projects/portfolio
 */
function PortfolioPage() {
  const tech = ['React', 'Tailwind CSS', 'Vite', 'React Router']

  const features = [
    'Fully responsive design — works on mobile, tablet, and desktop',
    'Dark / light mode toggle with smooth transition',
    'Animated hero section with floating tags and rotating profile ring',
    'Curved timeline with animated car moving along an SVG path',
    'React Router for dedicated project detail pages',
    'Reusable components (SectionHeading, SkillBadge, SkillGroup, TechBadge, etc.)',
    'Greeting animation before the main portfolio loads',
    'Deployed on GitHub Pages',
  ]

  const challenges = [
    'Making the SVG offset-path car animation work smoothly across browsers',
    'Balancing dark and light mode aesthetics simultaneously',
    'Keeping the codebase simple enough for a second-year CS student to explain in an interview',
    'Positioning 6 floating tags cleanly around the circular profile photo',
  ]

  const learned = [
    'How to structure a React project with modular, reusable components',
    'CSS animations using @keyframes and SVG motion paths',
    'Tailwind CSS dark mode with custom design tokens',
    'React Router v6 for client-side routing',
    'The importance of clean, readable code over over-engineering',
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
              Web Project
            </span>
            <a
              href="https://github.com/Rudra07911"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-white/10 px-2.5 py-1 rounded-full hover:opacity-70 transition-opacity"
              aria-label="View portfolio on GitHub (opens in new tab)"
            >
              <FiGithub className="w-3 h-3" />
              GitHub
              <HiOutlineExternalLink className="w-3 h-3" />
            </a>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-3">
            This Portfolio
          </h1>
          <p className="text-base text-gray-500 dark:text-gray-400">
            A personal developer portfolio built with React and Tailwind CSS — designed to be clean, professional, and easy to explain.
          </p>
        </div>

        {/* Sections */}
        <SectionBlock title="Project Overview">
          <p>
            This portfolio was built to showcase my projects, skills, and journey as a Computer Science student.
            The goal was to create something that looks professional without being over-engineered — simple
            enough to understand and explain, premium enough to make a strong first impression.
          </p>
        </SectionBlock>

        <SectionBlock title="Problem Statement">
          <p>
            As a second-year CS student applying for roles and teams, I needed a central place to present my
            work, skills, and background. I wanted something I had actually built — not a template —
            so I could speak to every design and technical decision with confidence.
          </p>
        </SectionBlock>

        <SectionBlock title="Solution">
          <p>
            I built the portfolio from scratch using React with Vite as the build tool and Tailwind CSS for
            styling. Every component is modular and reusable. Data is kept separate in plain JavaScript files
            so it is easy to update. React Router handles navigation to individual project detail pages.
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
            The portfolio is live and actively maintained. It is deployed on GitHub Pages. New projects and
            updates are added as they happen. The codebase is intentionally kept clean and minimal.
          </p>
        </SectionBlock>

      </div>
    </div>
  )
}

export default PortfolioPage

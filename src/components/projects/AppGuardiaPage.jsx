import { Link } from 'react-router-dom'
import { HiOutlineArrowLeft, HiOutlineLockClosed } from 'react-icons/hi'

/**
 * SectionBlock
 *
 * A reusable block for each section on the project detail page.
 * Keeps the layout consistent and DRY.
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
 * AppGuardiaPage
 *
 * Full project detail page for AppGuardia.
 * Route: /projects/appguardia
 */
function AppGuardiaPage() {
  const tech = ['Android', 'Kotlin', 'Firebase', 'Supabase']

  const features = [
    'Real-time app usage monitoring',
    'Screen time limits per application',
    'Uninstall alert notifications sent to parent device',
    'Child can request extra time — parent approves or denies',
    'App locking and restriction controls',
    'Secure parent–child device pairing',
  ]

  const challenges = [
    'Handling Android background service restrictions in newer OS versions',
    'Syncing real-time data reliably between child and parent devices',
    'Designing a UI that is clear for both parents and children',
    'Managing foreground services without excessive battery drain',
  ]

  const learned = [
    'How Android foreground services and accessibility APIs work',
    'Real-time database design with Firebase and Supabase',
    'Building two-device communication systems (child ↔ parent)',
    'Importance of testing on real devices, not just emulators',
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
              Android Application
            </span>
            <span className="inline-flex items-center gap-1 text-xs font-medium text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-white/10 px-2.5 py-1 rounded-full">
              <HiOutlineLockClosed className="w-3 h-3" />
              Source Code: Private
            </span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-3">
            AppGuardia
          </h1>
          <p className="text-base text-gray-500 dark:text-gray-400">
            A parental control application built for Android — designed for real families, not just as a school project.
          </p>
        </div>

        {/* Sections */}
        <SectionBlock title="Project Overview">
          <p>
            AppGuardia is an Android parental control app that gives parents meaningful visibility and control
            over their children's device usage. It was built to solve a real problem: parents wanting to manage
            screen time without being physically present.
          </p>
        </SectionBlock>

        <SectionBlock title="Problem Statement">
          <p>
            Screen time management for children is a growing concern. Most built-in parental controls are either
            too basic or too difficult to set up. Parents need a straightforward tool that works reliably on Android
            without requiring technical knowledge to configure.
          </p>
        </SectionBlock>

        <SectionBlock title="Solution">
          <p>
            AppGuardia runs as a background service on the child's device. Parents pair their device using a secure
            code, then get real-time visibility into app usage, can set time limits per app, and receive instant
            alerts when the child attempts to uninstall the app. Children can request extra time, which parents
            approve or deny from their own device.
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
            AppGuardia is functional and has been tested on real Android devices. The source code is
            kept private. The project is being refined further based on usability feedback.
          </p>
        </SectionBlock>

      </div>
    </div>
  )
}

export default AppGuardiaPage

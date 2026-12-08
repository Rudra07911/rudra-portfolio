/**
 * SectionHeading
 *
 * Reusable heading component used at the top of every section.
 * Accepts an optional section index number, a title, and an optional subtitle.
 *
 * Props:
 *   number   — optional editorial index (e.g. "01")
 *   title    — main heading text
 *   subtitle — optional supporting text below the heading
 */
function SectionHeading({ number, title, subtitle, centered = false }) {
  return (
    <div className={`mb-12 ${centered ? 'text-center' : ''}`}>
      {number && (
        <div
          className={`flex items-center gap-3 mb-3 ${centered ? 'justify-center' : ''}`}
          aria-hidden="true"
        >
          <span className="text-xs font-mono font-semibold tracking-widest text-accent">
            {number}
          </span>
          <span className="h-px w-10 bg-stone-300 dark:bg-white/15" />
        </div>
      )}
      <h2 className="text-2xl md:text-3xl font-bold text-[#1E1D1A] dark:text-[#EDEAE2] tracking-tight mb-3">
        {title}
      </h2>
      {subtitle && (
        <p
          className={`text-stone-600 dark:text-slate-300 text-base leading-relaxed max-w-2xl ${
            centered ? 'mx-auto' : ''
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  )
}

export default SectionHeading

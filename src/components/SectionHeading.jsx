/**
 * SectionHeading
 *
 * Reusable heading component used at the top of every section.
 * Accepts a title and an optional subtitle.
 *
 * Props:
 *   title    — main heading text
 *   subtitle — optional supporting text below the heading
 */
function SectionHeading({ title, subtitle }) {
  return (
    <div className="mb-12">
      <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white tracking-tight mb-3">
        {title}
      </h2>
      {subtitle && (
        <p className="text-gray-500 dark:text-gray-400 text-base leading-relaxed max-w-2xl">
          {subtitle}
        </p>
      )}
    </div>
  )
}

export default SectionHeading

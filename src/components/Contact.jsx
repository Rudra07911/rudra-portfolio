import { useState, useEffect, useRef } from 'react'
import SectionHeading from './SectionHeading.jsx'
import { HiOutlineMail, HiOutlineExternalLink, HiOutlinePhone } from 'react-icons/hi'
import { FiGithub, FiLinkedin, FiCheck } from 'react-icons/fi'

/**
 * Contact
 *
 * Centered contact section with Phone, Email, LinkedIn, and GitHub cards.
 */
function Contact() {
  const [copied, setCopied] = useState(null)
  const copyTimerRef = useRef(null)

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current)
    }
  }, [])

  // Contact links data — easy to update in one place
  const contactLinks = [
    {
      href: 'tel:+919561208731',
      icon: <HiOutlinePhone className="w-5 h-5 text-accent" aria-hidden="true" />,
      iconBg: 'bg-accent/10 dark:bg-accent/15',
      label: 'Phone',
      display: '+91 9561208731',
      ariaLabel: 'Call Rudra',
      external: false,
    },
    {
      href: 'mailto:masterrudra2901@gmail.com',
      icon: <HiOutlineMail className="w-5 h-5 text-accent" aria-hidden="true" />,
      iconBg: 'bg-accent/10 dark:bg-accent/15',
      label: 'Email',
      display: 'masterrudra2901@gmail.com',
      ariaLabel: 'Send an email',
      external: false,
    },
    {
      href: 'https://www.linkedin.com/in/rudra-mistry-3270132a4',
      icon: <FiLinkedin className="w-5 h-5 text-accent" aria-hidden="true" />,
      iconBg: 'bg-accent/10 dark:bg-accent/15',
      label: 'LinkedIn',
      display: 'linkedin.com/in/rudra-mistry',
      ariaLabel: 'Visit LinkedIn profile (opens in new tab)',
      external: true,
    },
    {
      href: 'https://github.com/Rudra07911',
      icon: <FiGithub className="w-5 h-5 text-stone-800 dark:text-slate-200" aria-hidden="true" />,
      iconBg: 'bg-[#E4DDD0] dark:bg-white/10',
      label: 'GitHub',
      display: 'github.com/Rudra07911',
      ariaLabel: 'Visit GitHub profile (opens in new tab)',
      external: true,
    },
  ]

  const handleLinkClick = (link) => {
    // If it's email or phone, copy to clipboard as a fallback
    // in case their OS doesn't have a default app configured.
    if (!link.external && navigator.clipboard?.writeText) {
      navigator.clipboard
        .writeText(link.display)
        .then(() => {
          setCopied(link.label)
          if (copyTimerRef.current) clearTimeout(copyTimerRef.current)
          copyTimerRef.current = setTimeout(() => setCopied(null), 2000)
        })
        .catch(() => {})
    }
  }

  return (
    <section
      id="contact"
      className="section-padding bg-[#DDD4C5]/85 dark:bg-[#202B3D]/90 border-y border-stone-400/35 dark:border-sky-100/[0.06]"
      aria-label="Contact"
    >
      <div className="max-w-5xl mx-auto">
        <SectionHeading
          number="07"
          title="Get In Touch"
          subtitle="I'm open to conversations, collaborations, and opportunities."
          centered
        />

        {/* ── Centered Contact Cards ── */}
        <div className="grid sm:grid-cols-2 gap-4 max-w-3xl mx-auto">
          {contactLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.external ? '_blank' : undefined}
              rel={link.external ? 'noopener noreferrer' : undefined}
              onClick={() => handleLinkClick(link)}
              className="glass-card p-5 flex items-center gap-4 hover-lift group"
              aria-label={link.ariaLabel}
            >
              <div className={`p-2.5 ${link.iconBg} rounded-xl flex-shrink-0`}>
                {link.icon}
              </div>

              <div className="min-w-0">
                <p className="text-xs text-stone-600 dark:text-slate-400 mb-0.5">{link.label}</p>
                <p className="text-sm font-medium text-gray-900 dark:text-white group-hover:underline break-words">
                  {link.display}
                </p>
              </div>

              {copied === link.label ? (
                <div className="ml-auto flex items-center gap-1.5 text-xs font-medium text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-900/30 px-2 py-1 rounded-md flex-shrink-0">
                  <FiCheck className="w-3.5 h-3.5" />
                  Copied
                </div>
              ) : (
                <HiOutlineExternalLink
                  className="w-4 h-4 text-gray-400 ml-auto opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0"
                  aria-hidden="true"
                />
              )}
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Contact

import { useState } from 'react'
import SectionHeading from './SectionHeading.jsx'
import { HiOutlineMail, HiOutlineExternalLink, HiOutlinePhone } from 'react-icons/hi'
import { FiGithub, FiLinkedin, FiCheck } from 'react-icons/fi'

/**
 * Contact
 *
 * Contact section with:
 * - Phone, Email, LinkedIn, GitHub links
 * - A working contact form using FormSubmit.co
 */
function Contact() {
  // Controlled form state
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [copied, setCopied] = useState(null)

  // Update the relevant field as the user types
  function handleChange(event) {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  // Form submission handler using FormSubmit.co AJAX API
  async function handleSubmit(event) {
    event.preventDefault()
    setIsSubmitting(true)
    
    try {
      const response = await fetch('https://formsubmit.co/ajax/masterrudra2901@gmail.com', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        },
        body: JSON.stringify({
            name: form.name,
            email: form.email,
            message: form.message
        })
      });

      if (response.ok) {
        setSubmitted(true)
        setForm({ name: '', email: '', message: '' })
      } else {
        console.error('Form submission failed');
      }
    } catch (error) {
      console.error('Error submitting form:', error);
    } finally {
      setIsSubmitting(false)
    }
  }

  // Contact links data — easy to update in one place
  const contactLinks = [
    {
      href: 'tel:+919561208731',
      icon: <HiOutlinePhone className="w-5 h-5 text-accent" aria-hidden="true" />,
      iconBg: 'bg-blue-50 dark:bg-blue-950/50',
      label: 'Phone',
      display: '+91 9561208731',
      ariaLabel: 'Call Rudra',
      external: false,
    },
    {
      href: 'mailto:masterrudra2901@gmail.com',
      icon: <HiOutlineMail className="w-5 h-5 text-accent" aria-hidden="true" />,
      iconBg: 'bg-blue-50 dark:bg-blue-950/50',
      label: 'Email',
      display: 'masterrudra2901@gmail.com',
      ariaLabel: 'Send an email',
      external: false,
    },
    {
      href: 'https://www.linkedin.com/in/rudra-mistry-3270132a4',
      icon: <FiLinkedin className="w-5 h-5 text-accent" aria-hidden="true" />,
      iconBg: 'bg-blue-50 dark:bg-blue-950/50',
      label: 'LinkedIn',
      display: 'linkedin.com/in/rudra-mistry',
      ariaLabel: 'Visit LinkedIn profile (opens in new tab)',
      external: true,
    },
    {
      href: 'https://github.com/Rudra07911',
      icon: <FiGithub className="w-5 h-5 text-gray-700 dark:text-gray-200" aria-hidden="true" />,
      iconBg: 'bg-gray-100 dark:bg-white/10',
      label: 'GitHub',
      display: 'github.com/Rudra07911',
      ariaLabel: 'Visit GitHub profile (opens in new tab)',
      external: true,
    },
  ]

  const handleLinkClick = (e, link) => {
    // If it's email or phone, copy to clipboard as a fallback 
    // in case their OS doesn't have a default app configured.
    if (!link.external) {
      try {
        navigator.clipboard.writeText(link.display)
        setCopied(link.label)
        setTimeout(() => setCopied(null), 2000)
      } catch (err) {
        console.error('Failed to copy', err)
      }
    }
  }

  return (
    <section
      id="contact"
      className="section-padding bg-[#ebdcb9] dark:bg-gray-900/50"
      aria-label="Contact"
    >
      <div className="max-w-5xl mx-auto">
        <SectionHeading
          title="Get In Touch"
          subtitle="I'm open to conversations, collaborations, and opportunities."
        />

        <div className="grid md:grid-cols-2 gap-8">

          {/* ── Contact Links ── */}
          <div className="flex flex-col gap-4">
            {contactLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.external ? '_blank' : undefined}
                rel={link.external ? 'noopener noreferrer' : undefined}
                onClick={(e) => handleLinkClick(e, link)}
                className="glass-card p-5 flex items-center gap-4 hover-lift group"
                aria-label={link.ariaLabel}
              >
                <div className={`p-2.5 ${link.iconBg} rounded-xl`}>
                  {link.icon}
                </div>
                
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mb-0.5">{link.label}</p>
                  <p className="text-sm font-medium text-gray-900 dark:text-white group-hover:underline">
                    {link.display}
                  </p>
                </div>

                {copied === link.label ? (
                  <div className="ml-auto flex items-center gap-1.5 text-xs font-medium text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-900/30 px-2 py-1 rounded-md">
                    <FiCheck className="w-3.5 h-3.5" />
                    Copied
                  </div>
                ) : (
                  <HiOutlineExternalLink
                    className="w-4 h-4 text-gray-400 ml-auto opacity-0 group-hover:opacity-100 transition-opacity"
                    aria-hidden="true"
                  />
                )}
              </a>
            ))}
          </div>

          {/* ── Contact Form ── */}
          <div className="glass-card p-7">
            {submitted ? (
              // Success state
              <div className="h-full flex flex-col items-center justify-center text-center gap-3">
                <div className="w-10 h-10 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                  <span className="text-green-600 dark:text-green-400 text-lg">✓</span>
                </div>
                <p className="font-medium text-gray-900 dark:text-white text-sm">
                  Message sent successfully!
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  I'll get back to you soon.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-2 text-xs text-accent underline underline-offset-2 hover:opacity-70 transition-opacity"
                >
                  Send another
                </button>
              </div>
            ) : (
              // Form state
              <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
                <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-1">
                  Send a Message
                </h3>

                {/* Name field */}
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1.5"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    placeholder="Your name"
                    className="w-full px-3.5 py-2.5 text-sm rounded-xl bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-accent/30 transition"
                  />
                </div>

                {/* Email field */}
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1.5"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    required
                    placeholder="your@email.com"
                    className="w-full px-3.5 py-2.5 text-sm rounded-xl bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-accent/30 transition"
                  />
                </div>

                {/* Message field */}
                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1.5"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    required
                    rows={4}
                    placeholder="What would you like to say?"
                    className="w-full px-3.5 py-2.5 text-sm rounded-xl bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-accent/30 transition resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`w-full py-2.5 bg-gray-900 dark:bg-white text-white dark:text-gray-900 text-sm font-medium rounded-xl hover:opacity-80 transition-opacity duration-200 ${isSubmitting ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            )}
          </div>

        </div>
      </div>
    </section>
  )
}

export default Contact

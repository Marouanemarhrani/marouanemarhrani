import { useState } from 'react'
import { toast } from 'react-toastify'
import { siGithub, siGmail } from 'simple-icons'
import { useLanguage } from '../context/LanguageContext'
import { profile } from '../data/portfolioData'

function Contact() {
  const { t } = useLanguage()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const emailLink = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}&su=${encodeURIComponent('Portfolio contact')}`

  async function handleSubmit(event) {
    event.preventDefault()
    setIsSubmitting(true)

    const form = event.currentTarget
    const formData = new FormData(form)

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${profile.email}`, {
        body: formData,
        headers: {
          Accept: 'application/json',
        },
        method: 'POST',
      })

      if (!response.ok) {
        throw new Error('Message could not be sent.')
      }

      toast.success(t.contact.success)
      form.reset()
    } catch {
      toast.error(t.contact.error)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section className="py-28" id="contact">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <h2 className="text-3xl font-black leading-tight tracking-tight text-white sm:text-4xl">
            {t.contact.title}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-slate-300 sm:text-base">
            {t.contact.description}
          </p>
        </div>
        <div
          className="mx-auto grid max-w-5xl gap-8 overflow-hidden rounded-[2.4rem] border border-blue-200/10 bg-gradient-to-br from-blue-950 via-slate-950 to-blue-950 p-6 text-white shadow-2xl shadow-black/30 sm:p-8 lg:grid-cols-[0.9fr_1.1fr]"
        >
          <div className="relative">
            <div className="absolute -left-24 -top-24 h-56 w-56 rounded-full bg-white/10 blur-3xl" />
            <h3 className="relative text-3xl font-black">{t.contact.cardTitle}</h3>
            <p className="relative mt-4 text-sm leading-6 text-slate-300">
              {t.contact.cardText}
            </p>
            <div className="mt-6 flex gap-3">
              <ContactIcon href={profile.github} label="GitHub" icon={<SimpleIcon icon={siGithub} />} />
              <ContactIcon href={profile.linkedin} label="LinkedIn" icon={<LinkedInIcon />} />
              <ContactIcon href={emailLink} label="Email" icon={<SimpleIcon icon={siGmail} />} />
            </div>
          </div>
          <form
            action={`https://formsubmit.co/${profile.email}`}
            className="grid gap-4"
            method="POST"
            onSubmit={handleSubmit}
          >
            <input name="_subject" type="hidden" value={t.contact.subject} />
            <input name="_template" type="hidden" value="table" />
            <input name="_captcha" type="hidden" value="false" />
            <input className="h-12 rounded-2xl border border-white/10 bg-white/10 px-4 text-sm text-white outline-none transition placeholder:text-slate-400 focus:border-blue-300 focus:ring-4 focus:ring-blue-500/15" name="name" placeholder={t.contact.name} required type="text" />
            <input className="h-12 rounded-2xl border border-white/10 bg-white/10 px-4 text-sm text-white outline-none transition placeholder:text-slate-400 focus:border-blue-300 focus:ring-4 focus:ring-blue-500/15" name="email" placeholder={t.contact.email} required type="email" />
            <textarea className="min-h-32 rounded-2xl border border-white/10 bg-white/10 px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-400 focus:border-blue-300 focus:ring-4 focus:ring-blue-500/15" name="message" placeholder={t.contact.message} required />
            <button
              className="h-12 rounded-2xl bg-blue-600 px-5 text-sm font-bold text-white transition-colors hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-60"
              disabled={isSubmitting}
              type="submit"
            >
              {isSubmitting ? t.contact.sending : t.contact.send}
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}

function ContactIcon({ href, label, icon }) {
  return (
    <a
      aria-label={label}
      className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/10 text-slate-200 transition-colors hover:bg-white hover:text-gray-950"
      href={href}
      rel="noreferrer"
      target={href.startsWith('http') ? '_blank' : undefined}
    >
      {icon}
    </a>
  )
}

function SimpleIcon({ icon }) {
  return (
    <svg aria-hidden="true" className="h-5 w-5" role="img" viewBox="0 0 24 24">
      <path d={icon.path} fill="currentColor" />
    </svg>
  )
}

function LinkedInIcon() {
  return (
    <svg aria-hidden="true" className="h-5 w-5" role="img" viewBox="0 0 24 24">
      <path
        d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.447-2.136 2.942v5.664H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.063 2.063 0 1 1 0-4.126 2.063 2.063 0 0 1 0 4.126zM7.119 20.452H3.554V9h3.565v11.452z"
        fill="currentColor"
      />
    </svg>
  )
}

export default Contact

import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { siDocker, siGithub, siGmail, siKubernetes, siLinux, siOpenjdk, siTerraform } from 'simple-icons'
import { useLanguage } from '../context/LanguageContext'
import { profile } from '../data/portfolioData'
import { navigateToSection, sectionRoutes } from '../lib/navigation'

const techLogos = [
  { name: 'Docker', icon: siDocker, color: '#2496ED' },
  { name: 'Kubernetes', icon: siKubernetes, color: '#326CE5' },
  { name: 'AWS', custom: 'aws', color: '#2563EB' },
  { name: 'Terraform', icon: siTerraform, color: '#844FBA' },
  { name: 'Java', icon: siOpenjdk, color: '#E76F00' },
  { name: 'Linux', icon: siLinux, color: '#F7DF1E' },
]

const logoSlots = [
  { position: 'left-[8%] top-[34%]', sequence: [0, 3, 5] },
  { position: 'left-[26%] top-[16%]', sequence: [1, 4, 2] },
  { position: 'right-[18%] top-[20%]', sequence: [2, 0, 3] },
  { position: 'right-[7%] top-[48%]', sequence: [3, 1, 5] },
  { position: 'left-[18%] bottom-[14%]', sequence: [4, 2, 0] },
  { position: 'right-[26%] bottom-[11%]', sequence: [5, 4, 1] },
]

function Hero() {
  const { t } = useLanguage()
  const emailLink = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}&su=${encodeURIComponent('Portfolio contact')}`

  return (
    <section className="relative min-h-screen overflow-hidden" id="home">
      <div className="absolute -left-24 bottom-8 h-72 w-72 rounded-[4rem] border border-blue-300/20 bg-blue-500/10 blur-sm rotate-12" />
      <div className="absolute -right-20 top-24 h-80 w-80 rounded-[4rem] border border-blue-300/20 bg-blue-500/10 blur-sm -rotate-12" />

      <div className="relative mx-auto grid min-h-screen max-w-7xl items-center gap-10 px-5 pb-16 pt-28 sm:px-8 lg:grid-cols-[0.88fr_1.12fr] lg:px-10">
        <motion.div
          className="z-10 text-center lg:text-left"
          initial={{ opacity: 0, x: -42 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <TypewriterIntro introPrefix={t.hero.introPrefix} />
          <h1 className="mt-4 max-w-2xl text-5xl font-black leading-[0.92] tracking-tight text-white sm:text-6xl lg:text-7xl">
            {t.hero.title1}
            <span className="block text-blue-300">{t.hero.title2}</span>
            <span className="block text-white">{t.hero.title3}</span>
          </h1>
          <p className="mt-6 max-w-xl text-base font-medium leading-8 text-blue-100/70">
            {t.hero.description}
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start">
            <a
              className="inline-flex h-12 items-center gap-2 rounded-full bg-blue-600 px-6 text-sm font-black text-white shadow-xl shadow-blue-950/40 transition-colors hover:bg-blue-500"
              href={sectionRoutes.contact}
              onClick={(event) => {
                event.preventDefault()
                navigateToSection('contact')
              }}
            >
              {t.hero.contact}
              <ArrowRight size={18} />
            </a>
            <a
              className="inline-flex h-12 items-center gap-2 rounded-full border border-blue-200/15 bg-white/10 px-5 text-sm font-black text-blue-100 backdrop-blur transition-colors hover:bg-white/15"
              href={sectionRoutes.projects}
              onClick={(event) => {
                event.preventDefault()
                navigateToSection('projects')
              }}
            >
              {t.hero.work}
            </a>
          </div>

          <div className="mt-10 h-px w-full max-w-md bg-blue-100/15" />

          <div className="mt-7 flex justify-center gap-3 lg:justify-start">
            <SocialLink href={profile.github} label="GitHub" icon={<SimpleIcon icon={siGithub} />} />
            <SocialLink href={profile.linkedin} label="LinkedIn" icon={<LinkedInIcon />} />
            <SocialLink href={emailLink} label="Email" icon={<SimpleIcon icon={siGmail} />} />
          </div>
        </motion.div>

        <motion.div
          className="relative z-10 mx-auto flex min-h-[560px] w-full max-w-2xl items-end justify-center"
          initial={{ opacity: 0, x: 42, scale: 0.96 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 0.85, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div
            className="absolute inset-x-10 bottom-8 top-24 rounded-full bg-blue-500/25 blur-3xl"
            animate={{ scale: [1, 1.08, 1], opacity: [0.45, 0.75, 0.45] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          />

          <div className="absolute inset-0">
            <motion.div
              className="absolute left-1/2 top-1/2 h-[430px] w-[430px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-blue-200/20"
              animate={{ rotate: 360 }}
              transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
            />
            <motion.div
              className="absolute left-1/2 top-1/2 h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-blue-200/10"
              animate={{ rotate: -360 }}
              transition={{ duration: 32, repeat: Infinity, ease: 'linear' }}
            />
            {logoSlots.map((slot, index) => (
              <TechLogoSlot key={slot.position} slot={slot} index={index} />
            ))}
          </div>

          <motion.div
            className="relative z-10 h-[470px] w-[350px] overflow-hidden rounded-[5rem_5rem_2rem_2rem] border border-blue-100/15 bg-gradient-to-b from-blue-50/20 to-black/20 shadow-2xl shadow-black/50 backdrop-blur"
            animate={{ y: [0, -14, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <img
              alt={profile.name}
              className="h-[112%] w-full object-cover object-top"
              src={profile.photo}
            />
            <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#050816] via-[#050816]/75 to-transparent" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

function TechLogoSlot({ slot, index }) {
  const duration = 9

  return (
    <motion.div
      className={`absolute ${slot.position}`}
      animate={{ y: [0, index % 2 === 0 ? -18 : 18, 0], rotate: [0, index % 2 === 0 ? 8 : -8, 0] }}
      transition={{ duration: 3.6 + index * 0.25, repeat: Infinity, ease: 'easeInOut' }}
    >
      <div className="relative h-14 w-14">
        {slot.sequence.map((techIndex, sequenceIndex) => {
          const tech = techLogos[techIndex]

          return (
            <motion.div
              className="absolute inset-0 flex items-center justify-center rounded-2xl bg-white/95 px-3 text-sm font-black shadow-2xl shadow-black/30 ring-1 ring-white/30 backdrop-blur"
              key={`${slot.position}-${tech.name}`}
              title={tech.name}
              animate={{
                opacity: [0, 1, 1, 0],
                scale: [0.72, 1, 1, 0.72],
                rotate: [sequenceIndex % 2 === 0 ? -10 : 10, 0, 0, sequenceIndex % 2 === 0 ? 10 : -10],
              }}
              transition={{
                duration,
                repeat: Infinity,
                delay: sequenceIndex * (duration / slot.sequence.length) + index * 0.2,
                times: [0, 0.08, 0.28, 0.36],
                ease: 'easeInOut',
              }}
            >
              <LogoIcon tech={tech} />
            </motion.div>
          )
        })}
      </div>
    </motion.div>
  )
}

function LogoIcon({ tech }) {
  if (tech.custom === 'aws') return <AwsLogo color={tech.color} />

  return (
    <svg
      aria-label={tech.name}
      className="h-8 w-8"
      role="img"
      viewBox="0 0 24 24"
      style={{ color: tech.color }}
    >
      <path d={tech.icon.path} fill="currentColor" />
    </svg>
  )
}

function TypewriterIntro({ introPrefix }) {
  const parts = [
    { text: introPrefix, className: 'text-blue-100/75' },
    { text: 'Marouane Marhrani', className: 'text-blue-400' },
  ]

  return (
    <motion.p
      aria-label={`${introPrefix}Marouane Marhrani`}
      className="text-xl font-black"
      initial="hidden"
      animate="visible"
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: 0.045,
            delayChildren: 0.35,
          },
        },
      }}
    >
      {parts.map((part) => (
        <span className={part.className} key={part.text}>
          {part.text.split('').map((letter, index) => (
            <motion.span
              aria-hidden="true"
              className="inline-block"
              key={`${part.text}-${letter}-${index}`}
              variants={{
                hidden: { opacity: 0, y: 8, filter: 'blur(4px)' },
                visible: { opacity: 1, y: 0, filter: 'blur(0px)' },
              }}
              transition={{ duration: 0.18 }}
            >
              {letter === ' ' ? '\u00A0' : letter}
            </motion.span>
          ))}
        </span>
      ))}
      <motion.span
        aria-hidden="true"
        animate={{ opacity: [0, 1, 1, 0] }}
        className="ml-1 inline-block h-5 w-[2px] translate-y-1 rounded-full bg-blue-300"
        transition={{ duration: 0.9, repeat: Infinity, ease: 'easeInOut' }}
      />
    </motion.p>
  )
}

function AwsLogo({ color }) {
  return (
    <svg aria-label="AWS" className="h-9 w-12" role="img" viewBox="0 0 72 44">
      <text
        fill={color}
        fontFamily="Arial, Helvetica, sans-serif"
        fontSize="23"
        fontWeight="800"
        x="4"
        y="25"
      >
        AWS
      </text>
      <path
        d="M15 32c12 7 28 7 43-1"
        fill="none"
        stroke={color}
        strokeLinecap="round"
        strokeWidth="4"
      />
      <path d="M58 31l-7-1 4 6z" fill={color} />
    </svg>
  )
}

function SocialLink({ href, label, icon }) {
  return (
    <a
      aria-label={label}
      className="flex h-11 w-11 items-center justify-center rounded-2xl border border-blue-200/15 bg-white/10 text-blue-50/75 shadow-sm backdrop-blur transition-colors hover:bg-blue-600 hover:text-white"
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

export default Hero

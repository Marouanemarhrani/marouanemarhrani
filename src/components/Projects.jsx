import { motion } from 'framer-motion'
import { siGithub } from 'simple-icons'
import { useLanguage } from '../context/LanguageContext'
import { projects } from '../data/portfolioData'

function Projects() {
  const { t } = useLanguage()

  return (
    <section className="py-28" id="projects">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <h2 className="text-3xl font-black leading-tight tracking-tight text-white sm:text-4xl">
            {t.projects.title}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-slate-300 sm:text-base">
            {t.projects.description}
          </p>
        </div>

        <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-2">
          {projects.map((project, index) => (
            <article
              className="group flex min-h-[30rem] flex-col overflow-hidden rounded-[2rem] border border-blue-200/10 bg-white/10 shadow-xl shadow-black/20 backdrop-blur transition-colors hover:border-blue-300/30 hover:shadow-2xl hover:shadow-blue-950/30"
              key={project.title}
            >
              <div className="relative flex h-52 items-center justify-center overflow-hidden bg-gradient-to-br from-blue-950 via-slate-950 to-blue-700 text-5xl font-black text-white">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_20%,rgba(255,255,255,0.25),transparent_18rem)]" />
                <ProjectVisual type={index === 0 ? 'secureflow' : 'observeflow'} />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-xl font-black text-white">{project.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-6 text-blue-100/65">
                  {index === 0 ? t.projects.secureflow : t.projects.observeflow}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span className="rounded-full border border-blue-200/10 bg-white/10 px-3 py-1 text-xs font-bold text-blue-50/70" key={tech}>
                      {tech}
                    </span>
                  ))}
                </div>
                <a
                  className="mt-6 inline-flex h-11 items-center justify-center gap-2 rounded-2xl bg-blue-600 px-4 text-sm font-bold text-white transition-colors hover:bg-blue-500"
                  href={project.link}
                  rel="noreferrer"
                  target="_blank"
                >
                  <svg aria-hidden="true" className="h-4 w-4" role="img" viewBox="0 0 24 24">
                    <path d={siGithub.path} fill="currentColor" />
                  </svg>
                  {t.projects.github}
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function ProjectVisual({ type }) {
  if (type === 'observeflow') {
    return (
      <div className="relative h-full w-full">
        <motion.div
          animate={{ opacity: [0.35, 0.75, 0.35], scale: [1, 1.08, 1] }}
          className="absolute left-1/2 top-1/2 h-48 w-48 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-400/15 blur-2xl"
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        />
        <svg className="absolute inset-0 h-full w-full" role="img" viewBox="0 0 520 220">
          <title>ObserveFlow observability architecture</title>
          <defs>
            <linearGradient id="observeLine" x1="0" x2="1">
              <stop offset="0%" stopColor="#38bdf8" />
              <stop offset="100%" stopColor="#2563eb" />
            </linearGradient>
          </defs>
          <path
            d="M96 76 C176 36 286 38 414 82"
            fill="none"
            stroke="rgba(147,197,253,0.28)"
            strokeDasharray="8 8"
            strokeWidth="2"
          />
          <path
            d="M120 142 C204 178 315 178 402 132"
            fill="none"
            stroke="rgba(147,197,253,0.25)"
            strokeDasharray="8 8"
            strokeWidth="2"
          />
          {[
            ['Gateway', 92, 82],
            ['Order', 222, 56],
            ['Inventory', 352, 86],
          ].map(([label, x, y]) => (
            <g key={label}>
              <rect
                fill="rgba(15,23,42,0.9)"
                height="44"
                rx="14"
                stroke="rgba(147,197,253,0.32)"
                width="104"
                x={x}
                y={y}
              />
              <text fill="#dbeafe" fontSize="12" fontWeight="800" textAnchor="middle" x={x + 52} y={y + 27}>
                {label}
              </text>
            </g>
          ))}
          <g>
            <rect
              fill="rgba(255,255,255,0.95)"
              height="58"
              rx="18"
              stroke="rgba(147,197,253,0.45)"
              width="168"
              x="176"
              y="128"
            />
            <text fill="#2563eb" fontSize="13" fontWeight="900" textAnchor="middle" x="260" y="152">
              OpenTelemetry
            </text>
            <text fill="#64748b" fontSize="10" fontWeight="700" textAnchor="middle" x="260" y="169">
              metrics / logs / traces
            </text>
          </g>
          <motion.circle
            animate={{ cx: [105, 238, 365], cy: [76, 54, 86], opacity: [0, 1, 0] }}
            fill="url(#observeLine)"
            r="6"
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.path
            animate={{ pathLength: [0.2, 1, 0.2] }}
            d="M130 158 C190 186 330 186 394 150"
            fill="none"
            stroke="url(#observeLine)"
            strokeLinecap="round"
            strokeWidth="4"
            transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
          />
          {['Prometheus', 'Loki', 'Tempo', 'Grafana'].map((label, index) => (
            <g key={label}>
              <circle cx={140 + index * 80} cy="202" fill="rgba(255,255,255,0.92)" r="22" />
              <text fill="#1d4ed8" fontSize="9" fontWeight="900" textAnchor="middle" x={140 + index * 80} y="206">
                {label}
              </text>
            </g>
          ))}
        </svg>
      </div>
    )
  }

  return (
    <div className="relative h-full w-full">
      <motion.div
        animate={{ opacity: [0.45, 0.8, 0.45], scale: [1, 1.07, 1] }}
        className="absolute left-1/2 top-1/2 h-52 w-52 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-500/20 blur-2xl"
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      />
      <svg className="absolute inset-0 h-full w-full" role="img" viewBox="0 0 520 220">
        <title>SecureFlow DevSecOps pipeline architecture</title>
        <defs>
          <linearGradient id="secureLine" x1="0" x2="1">
            <stop offset="0%" stopColor="#60a5fa" />
            <stop offset="100%" stopColor="#22d3ee" />
          </linearGradient>
        </defs>
        <path
          d="M70 112 H450"
          fill="none"
          stroke="rgba(147,197,253,0.25)"
          strokeDasharray="10 10"
          strokeWidth="3"
        />
        <motion.path
          animate={{ pathLength: [0, 1, 0] }}
          d="M70 112 H450"
          fill="none"
          stroke="url(#secureLine)"
          strokeLinecap="round"
          strokeWidth="5"
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        />
        {[
          ['Code', 76, 92],
          ['CI', 160, 92],
          ['Scan', 244, 92],
          ['GitOps', 328, 92],
          ['K8s', 412, 92],
        ].map(([label, x, y], index) => (
          <motion.g
            animate={{ y: [0, index % 2 === 0 ? -4 : 4, 0] }}
            key={label}
            transition={{ duration: 2.6 + index * 0.2, repeat: Infinity, ease: 'easeInOut' }}
          >
            <rect
              fill={index === 2 ? 'rgba(37,99,235,0.9)' : 'rgba(255,255,255,0.94)'}
              height="48"
              rx="16"
              stroke="rgba(147,197,253,0.45)"
              width="64"
              x={x}
              y={y}
            />
            <text
              fill={index === 2 ? '#ffffff' : '#1d4ed8'}
              fontSize="12"
              fontWeight="900"
              textAnchor="middle"
              x={x + 32}
              y={y + 30}
            >
              {label}
            </text>
          </motion.g>
        ))}
        <g>
          <rect
            fill="rgba(15,23,42,0.86)"
            height="44"
            rx="14"
            stroke="rgba(147,197,253,0.32)"
            width="176"
            x="172"
            y="28"
          />
          <text fill="#dbeafe" fontSize="12" fontWeight="900" textAnchor="middle" x="260" y="55">
            9 security gates
          </text>
        </g>
        <g>
          <rect
            fill="rgba(15,23,42,0.86)"
            height="36"
            rx="13"
            stroke="rgba(147,197,253,0.25)"
            width="142"
            x="98"
            y="164"
          />
          <text fill="#bfdbfe" fontSize="10" fontWeight="800" textAnchor="middle" x="169" y="187">
            Docker + PostgreSQL
          </text>
          <rect
            fill="rgba(15,23,42,0.86)"
            height="36"
            rx="13"
            stroke="rgba(147,197,253,0.25)"
            width="142"
            x="280"
            y="164"
          />
          <text fill="#bfdbfe" fontSize="10" fontWeight="800" textAnchor="middle" x="351" y="187">
            Argo CD + Kyverno
          </text>
        </g>
      </svg>
    </div>
  )
}

export default Projects

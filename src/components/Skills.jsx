import {
  siAngular,
  siApachemaven,
  siArgo,
  siC,
  siCisco,
  siCloudflare,
  siConfluence,
  siCplusplus,
  siDjango,
  siDocker,
  siDotnet,
  siGit,
  siGithubactions,
  siGitlab,
  siGooglecloud,
  siGradle,
  siGrafana,
  siHelm,
  siJavascript,
  siJenkins,
  siJira,
  siKubernetes,
  siLinux,
  siMongodb,
  siMysql,
  siNodedotjs,
  siNotion,
  siOpenjdk,
  siOwasp,
  siPhp,
  siPostgresql,
  siPrometheus,
  siPulumi,
  siPython,
  siReact,
  siRedis,
  siSpringboot,
  siScrumalliance,
  siSymfony,
  siTerraform,
  siTrello,
  siTrivy,
  siVuedotjs,
} from 'simple-icons'
import { useLanguage } from '../context/LanguageContext'

const technologies = [
  { name: 'Docker', icon: siDocker },
  { name: 'Kubernetes', icon: siKubernetes },
  { name: 'Helm', icon: siHelm },
  { name: 'Argo CD', icon: siArgo },
  { name: 'AWS', mark: 'AWS', color: '#ff9900' },
  { name: 'Microsoft Azure', mark: 'AZ', color: '#0078d4' },
  { name: 'Google Cloud', icon: siGooglecloud },
  { name: 'Cloudflare', icon: siCloudflare },
  { name: 'Terraform', icon: siTerraform },
  { name: 'Pulumi', icon: siPulumi },
  { name: 'CloudFormation', mark: 'CFN', color: '#ff9900' },
  { name: 'GitHub Actions', icon: siGithubactions },
  { name: 'GitLab CI', icon: siGitlab },
  { name: 'Jenkins', icon: siJenkins },
  { name: 'Maven', icon: siApachemaven },
  { name: 'Gradle', icon: siGradle },
  { name: 'Trivy', icon: siTrivy },
  { name: 'OWASP ZAP', icon: siOwasp },
  { name: 'Semgrep', mark: 'SG', color: '#60a5fa' },
  { name: 'Checkov', mark: 'CKV', color: '#8b5cf6' },
  { name: 'Gitleaks', mark: 'GL', color: '#f87171' },
  { name: 'Kyverno', mark: 'KY', color: '#22c55e' },
  { name: 'Prometheus', icon: siPrometheus },
  { name: 'Grafana', icon: siGrafana },
  { name: 'CloudWatch', mark: 'CW', color: '#ff9900' },
  { name: 'Linux', icon: siLinux },
  { name: 'Cisco', icon: siCisco },
  { name: 'Java', icon: siOpenjdk },
  { name: 'Python', icon: siPython },
  { name: 'C', icon: siC },
  { name: 'C++', icon: siCplusplus },
  { name: 'C# / ASP.NET', icon: siDotnet },
  { name: 'JavaScript', icon: siJavascript },
  { name: 'PHP', icon: siPhp },
  { name: 'SQL', mark: 'SQL', color: '#38bdf8' },
  { name: 'Spring Boot', icon: siSpringboot },
  { name: 'Node.js', icon: siNodedotjs },
  { name: 'Django', icon: siDjango },
  { name: 'Symfony', icon: siSymfony },
  { name: 'Angular', icon: siAngular },
  { name: 'React', icon: siReact },
  { name: 'Vue.js', icon: siVuedotjs },
  { name: 'PostgreSQL', icon: siPostgresql },
  { name: 'MySQL', icon: siMysql },
  { name: 'MongoDB', icon: siMongodb },
  { name: 'Redis', icon: siRedis },
  { name: 'Git', icon: siGit },
  { name: 'Jira', icon: siJira },
  { name: 'Confluence', icon: siConfluence },
  { name: 'Trello', icon: siTrello },
  { name: 'Notion', icon: siNotion },
  { name: 'Agile / Scrum', icon: siScrumalliance },
]

function LogoTile({ technology, index }) {
  return (
    <div
      aria-label={technology.name}
      className="group relative flex aspect-square items-center justify-center rounded-2xl border border-white/10 bg-white/[0.06] shadow-lg shadow-black/20 backdrop-blur transition-colors hover:border-blue-300/40 hover:bg-white/[0.11]"
      key={technology.name}
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white shadow-xl shadow-black/20 sm:h-14 sm:w-14">
        {technology.icon ? (
          <svg aria-hidden="true" className="h-7 w-7 sm:h-8 sm:w-8" role="img" viewBox="0 0 24 24">
            <path d={technology.icon.path} fill={`#${technology.icon.hex}`} />
          </svg>
        ) : (
          <span
            className="text-sm font-black tracking-tight"
            style={{ color: technology.color }}
          >
            {technology.mark}
          </span>
        )}
      </div>

      <span className="pointer-events-none absolute -bottom-3 left-1/2 z-10 w-max max-w-32 -translate-x-1/2 rounded-full border border-blue-300/20 bg-[#081426] px-3 py-1 text-center text-xs font-bold text-white opacity-0 shadow-xl shadow-black/30 transition duration-200 group-hover:bottom-2 group-hover:opacity-100">
        {technology.name}
      </span>
    </div>
  )
}

function Skills() {
  const { t } = useLanguage()

  return (
    <section className="relative overflow-hidden py-20 sm:py-24" id="skills">
      <div className="absolute left-1/2 top-8 h-72 w-72 -translate-x-1/2 rounded-full bg-blue-600/10 blur-3xl" />
      <div className="absolute bottom-12 right-0 h-80 w-80 rounded-full bg-cyan-400/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <h2 className="text-3xl font-black leading-tight tracking-tight text-white sm:text-4xl">
            {t.skills.title}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-slate-300 sm:text-base">
            {t.skills.description}
          </p>
        </div>

        <div
          className="grid grid-cols-4 gap-3 sm:grid-cols-6 sm:gap-4 lg:grid-cols-8 xl:grid-cols-10"
          style={{ perspective: 1000 }}
        >
          {technologies.map((technology, index) => (
            <LogoTile index={index} key={technology.name} technology={technology} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills

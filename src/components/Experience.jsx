import { useLanguage } from '../context/LanguageContext'
import { experience } from '../data/portfolioData'

function Experience() {
  const { t } = useLanguage()
  const translatedExperience = [
    {
      role: t.experience.forumRole,
      dates: t.experience.forumDates,
      description: t.experience.forumDescription,
    },
    {
      role: t.experience.digitalioRole,
      dates: t.experience.digitalioDates,
      description: t.experience.digitalioDescription,
    },
  ]

  return (
    <section className="py-28" id="experience">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <h2 className="text-3xl font-black leading-tight tracking-tight text-white sm:text-4xl">
            {t.experience.title}
          </h2>
        </div>
        <div className="mx-auto grid max-w-4xl gap-5">
          {experience.map((item, index) => (
            <article
              className="rounded-[2rem] border border-blue-200/10 bg-white/10 p-6 shadow-xl shadow-black/20 backdrop-blur transition-colors hover:border-blue-300/30 hover:shadow-2xl hover:shadow-blue-950/30"
              key={item.role}
            >
              <div className="flex flex-col gap-4 sm:flex-row">
                <div className="flex h-16 w-24 shrink-0 items-center justify-center rounded-2xl border border-blue-200/10 bg-white p-3 shadow-lg shadow-black/20">
                  <img
                    alt={item.logoAlt}
                    className="max-h-10 max-w-full object-contain"
                    loading="lazy"
                    src={item.logo}
                  />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-semibold text-blue-300">
                    <span>{translatedExperience[index].dates}</span>
                    {item.location ? <span className="text-blue-100/45">{item.location}</span> : null}
                  </div>
                  <h3 className="mt-1 text-xl font-bold text-white">{translatedExperience[index].role}</h3>
                  <p className="mt-1 font-medium text-blue-50/80">{item.company}</p>
                  <p className="mt-3 text-sm leading-6 text-blue-100/65">{translatedExperience[index].description}</p>
                  {item.technologies ? (
                    <div className="mt-5 flex flex-wrap gap-2">
                      {item.technologies.map((tech) => (
                        <span
                          className="rounded-full border border-blue-200/10 bg-white/10 px-3 py-1 text-xs font-bold text-blue-50/70"
                          key={tech}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  ) : null}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Experience

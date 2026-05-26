import { useLanguage } from '../context/LanguageContext'
import { education } from '../data/portfolioData'

function Education() {
  const { t } = useLanguage()
  const translatedEducation = [
    {
      degree: t.education.master,
      school: t.education.epsi,
      description: t.education.masterDescription,
    },
    {
      degree: t.education.bachelor,
      school: t.education.epsi,
      description: t.education.bachelorDescription,
    },
    {
      degree: t.education.engineering,
      school: education[2].school,
      description: t.education.engineeringDescription,
    },
  ]

  return (
    <section className="py-28" id="education">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <h2 className="text-3xl font-black leading-tight tracking-tight text-white sm:text-4xl">
            {t.education.title}
          </h2>
        </div>
        <div className="mx-auto grid max-w-4xl gap-5">
          {education.map((item, index) => (
            <article
              className="rounded-[2rem] border border-blue-200/10 bg-gradient-to-br from-white/[0.12] to-white/[0.04] p-6 shadow-sm backdrop-blur transition-colors hover:border-blue-300/30 hover:shadow-xl hover:shadow-blue-950/30"
              key={item.degree}
            >
              <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
                <div className="flex h-16 w-24 shrink-0 items-center justify-center rounded-2xl border border-blue-200/10 bg-white p-3 shadow-lg shadow-black/20">
                  <img
                    alt={item.logoAlt}
                    className="max-h-10 max-w-full object-contain"
                    loading="lazy"
                    src={item.logo}
                  />
                </div>
                <div>
                  <p className="text-sm font-semibold text-blue-300">{item.dates}</p>
                  <h3 className="mt-1 text-xl font-bold text-white">{translatedEducation[index].degree}</h3>
                  <p className="mt-1 font-medium text-blue-50/80">{translatedEducation[index].school}</p>
                  <p className="mt-3 text-sm leading-6 text-blue-100/65">{translatedEducation[index].description}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Education

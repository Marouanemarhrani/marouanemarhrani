import { createContext, useContext, useMemo, useState } from 'react'

const translations = {
  en: {
    langLabel: 'FR',
    nav: {
      home: 'Home',
      skills: 'Skills',
      projects: 'Projects',
      education: 'Education',
      experience: 'Experience',
      contact: 'Contact',
      download: 'Download CV',
    },
    hero: {
      introPrefix: 'Hey, I am ',
      title1: 'DevSecOps',
      title2: '& Cloud',
      title3: 'Engineer',
      description:
        'I turn infrastructure, pipelines, and security practices into reliable systems that teams can ship with confidence.',
      contact: 'Contact me',
      work: 'View work',
    },
    skills: {
      title: 'Skills & Technologies',
      description:
        'A compact view of the tools from my DevSecOps, cloud, development, and monitoring stack. Hover a logo to see its name.',
    },
    projects: {
      title: 'Projects',
      description:
        'Practical DevSecOps and cloud projects focused on delivery, reliability, and production-style engineering.',
      github: 'View on GitHub',
      secureflow:
        'A full DevSecOps platform running a Spring Boot API with PostgreSQL on Kubernetes, secured with a 9-gate CI/CD pipeline, GitOps delivery, policy checks, and monitoring.',
      observeflow:
        'A complete observability platform for distributed microservices, using OpenTelemetry to collect metrics, logs, and traces through Prometheus, Loki, Tempo, and Grafana.',
    },
    education: {
      title: 'Academic Background',
      master: "Master's Degree in IT and Information Systems",
      bachelor: "Bachelor's Degree in Computer Science and Networks",
      engineering: 'Engineering Program in Information and Communication Systems',
      epsi: 'EPSI - Private School of Computer Science',
      masterDescription:
        'Focused on distributed systems, DevSecOps automation, cloud computing, network virtualization, service-oriented architectures, distributed architectures, and data processing.',
      bachelorDescription:
        'Studied algorithms, C, C++, Java, object-oriented programming, system and network programming, web development, databases, operating systems, networks, and telecoms.',
      engineeringDescription:
        'Scientific and engineering curriculum covering Java programming, Unix systems, hardware architecture, signal processing, automation, electronics, and IoT.',
    },
    experience: {
      title: 'Professional Experience',
      forumRole: 'DevSecOps and Cloud Engineer - Final-Year Internship',
      forumDates: 'April 2026 - Present',
      forumDescription:
        'Final-year internship focused on DevSecOps and cloud engineering: contributing to CI/CD pipeline design, improvement, and security; deploying containerized applications with Docker and Kubernetes on Linux environments; and automating AWS cloud infrastructure with Terraform.',
      digitalioRole: 'DevSecOps and Cloud Engineer - Internship',
      digitalioDates: 'January 2026 - March 2026',
      digitalioDescription:
        'Automated deployment of an internal application through CI/CD pipelines, improving environment reproducibility and delivery flow. Built and maintained GitHub Actions workflows, containerized backend and frontend services with Docker, deployed to Kubernetes on AWS with Helm and Argo CD, integrated SAST/DAST vulnerability scanning, wrote Terraform and Kubernetes YAML manifests, developed a SQL data-processing component, and implemented monitoring with Prometheus, Grafana, and AWS CloudWatch.',
    },
    contact: {
      title: 'Contact',
      description: 'Send me a message or reach out directly through GitHub, LinkedIn, or email.',
      cardTitle: 'Available for opportunities',
      cardText:
        'I am open to student projects, internships, collaborations, and conversations with recruiters or teachers.',
      name: 'Your name',
      email: 'Your email',
      message: 'Your message',
      send: 'Send message',
      sending: 'Sending...',
      success: 'Message sent successfully.',
      error: 'Message not sent. Please try again or email me directly.',
      subject: 'New message from portfolio',
    },
    footer: {
      description:
        'Building secure automation, cloud infrastructure, and reliable deployment workflows from Toulouse, France.',
      rights: 'All rights reserved.',
    },
  },
  fr: {
    langLabel: 'EN',
    nav: {
      home: 'Accueil',
      skills: 'Compétences',
      projects: 'Projets',
      education: 'Formation',
      experience: 'Expérience',
      contact: 'Contact',
      download: 'Télécharger CV',
    },
    hero: {
      introPrefix: 'Salut, je suis ',
      title1: 'Ingénieur',
      title2: 'DevSecOps',
      title3: '& Cloud',
      description:
        'Je transforme l’infrastructure, les pipelines et les pratiques de sécurité en systèmes fiables, prêts pour la production.',
      contact: 'Me contacter',
      work: 'Voir projets',
    },
    skills: {
      title: 'Compétences & Technologies',
      description:
        'Une vue compacte des outils que j’utilise en DevSecOps, cloud, développement et monitoring. Survolez un logo pour voir son nom.',
    },
    projects: {
      title: 'Projets',
      description:
        'Projets DevSecOps et cloud orientés livraison, fiabilité et pratiques proches de la production.',
      github: 'Voir sur GitHub',
      secureflow:
        'Plateforme DevSecOps complète avec API Spring Boot et PostgreSQL sur Kubernetes, sécurisée par un pipeline CI/CD à 9 étapes, GitOps, politiques de sécurité et monitoring.',
      observeflow:
        'Plateforme d’observabilité complète pour microservices distribués, utilisant OpenTelemetry pour collecter métriques, logs et traces via Prometheus, Loki, Tempo et Grafana.',
    },
    education: {
      title: 'Parcours Académique',
      master: "Master Expert en informatique et systèmes d'information",
      bachelor: 'Bachelor Informatique et Réseaux',
      engineering: "Cycle d'ingénieur en Systèmes d'Information et de Communication",
      epsi: 'EPSI - École Privée des Sciences Informatiques',
      masterDescription:
        'Spécialisation en systèmes distribués, automatisation DevSecOps, cloud computing, virtualisation réseau, architectures orientées services, architectures distribuées et traitement de données.',
      bachelorDescription:
        'Formation en algorithmique, C, C++, Java, programmation orientée objet, programmation système et réseau, développement web, bases de données, systèmes d’exploitation, réseaux et télécommunications.',
      engineeringDescription:
        'Formation scientifique et ingénieur couvrant Java, systèmes Unix, architecture matérielle, traitement du signal, automatique, électronique et IoT.',
    },
    experience: {
      title: 'Expérience Professionnelle',
      forumRole: "Ingénieur DevSecOps et Cloud - Stage de Fin d'Études",
      forumDates: "Avril 2026 - Aujourd'hui",
      forumDescription:
        'Stage de fin d’études orienté DevSecOps et cloud: participation à la conception, l’amélioration et la sécurisation de pipelines CI/CD, déploiement d’applications conteneurisées avec Docker et Kubernetes sur Linux, et automatisation d’infrastructures AWS avec Terraform.',
      digitalioRole: 'Ingénieur DevSecOps et Cloud - Stage',
      digitalioDates: 'Janvier 2026 - Mars 2026',
      digitalioDescription:
        'Automatisation du déploiement d’une application interne via CI/CD afin d’améliorer la reproductibilité des environnements. Conception de workflows GitHub Actions, conteneurisation backend/frontend avec Docker, déploiement Kubernetes sur AWS avec Helm et Argo CD, intégration de scans SAST/DAST, rédaction de Terraform et manifests Kubernetes YAML, développement d’un composant SQL et supervision avec Prometheus, Grafana et AWS CloudWatch.',
    },
    contact: {
      title: 'Contact',
      description: 'Envoyez-moi un message ou contactez-moi via GitHub, LinkedIn ou email.',
      cardTitle: 'Ouvert aux opportunités',
      cardText:
        'Je suis ouvert aux projets étudiants, stages, collaborations et échanges avec recruteurs ou enseignants.',
      name: 'Votre nom',
      email: 'Votre email',
      message: 'Votre message',
      send: 'Envoyer le message',
      sending: 'Envoi...',
      success: 'Message envoyé avec succès.',
      error: 'Message non envoyé. Réessayez ou contactez-moi directement par email.',
      subject: 'Nouveau message depuis le portfolio',
    },
    footer: {
      description:
        'Je construis des automatisations sécurisées, des infrastructures cloud et des workflows de déploiement fiables depuis Toulouse, France.',
      rights: 'Tous droits réservés.',
    },
  },
}

const LanguageContext = createContext(null)

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(() => localStorage.getItem('portfolio-language') || 'en')

  const value = useMemo(() => {
    const switchLanguage = () => {
      setLanguage((current) => {
        const next = current === 'en' ? 'fr' : 'en'
        localStorage.setItem('portfolio-language', next)
        return next
      })
    }

    return {
      language,
      switchLanguage,
      t: translations[language],
    }
  }, [language])

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const context = useContext(LanguageContext)

  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider')
  }

  return context
}

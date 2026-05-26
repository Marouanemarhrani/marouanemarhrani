export const profile = {
  name: 'Marouane Marhrani',
  role: 'Ingénieur DevSecOps et Cloud',
  targetRole: 'DevSecOps / Cloud Engineer',
  location: 'Toulouse, France',
  phone: '+33 7 67 91 49 34',
  email: 'marhranim@gmail.com',
  github: 'https://github.com/marouanemarhrani',
  linkedin: 'https://linkedin.com/in/marouanemarhrani',
  cvPath: '/cv.pdf',
  photo: '/profile.png',
  intro:
    'I am a computer science and networks engineer specialized in distributed systems, DevSecOps, cloud engineering, CI/CD, containerization, infrastructure as code, and application security.',
  about:
    'Graduated from EPSI after two years at INSA Euro-Méditerranée, I focus on Linux environments, cloud architectures, Kubernetes deployments, Terraform automation, and secure software delivery. I am looking for a DevSecOps / Cloud Engineering role and I am available across France.',
}

export const skills = [
  'Docker',
  'Kubernetes',
  'Terraform',
  'AWS',
  'GitHub Actions',
  'Helm',
  'Argo CD',
  'Prometheus',
  'Grafana',
  'CloudWatch',
  'Trivy',
  'Semgrep',
  'Checkov',
  'Gitleaks',
  'OWASP ZAP',
  'Linux',
  'Java',
  'Python',
  'React',
  'Angular',
  'Spring Boot',
  'PostgreSQL',
  'MongoDB',
  'Redis',
]

export const projects = [
  {
    title: 'SecureFlow DevSecOps Platform',
    description:
      'A full DevSecOps platform running a Spring Boot API with PostgreSQL on Kubernetes, secured with a 9-gate CI/CD pipeline, GitOps delivery, policy checks, and monitoring.',
    technologies: [
      'Java 21',
      'Spring Boot',
      'PostgreSQL',
      'Docker',
      'Kubernetes',
      'Helm',
      'GitHub Actions',
      'Argo CD',
      'Prometheus',
      'Grafana',
      'Kyverno',
      'Trivy',
      'Semgrep',
      'Checkov',
      'OWASP ZAP',
    ],
    link: 'https://github.com/Marouanemarhrani/secureflow/',
  },
  {
    title: 'ObserveFlow Observability Platform',
    description:
      'A complete observability platform for distributed microservices, using OpenTelemetry to collect metrics, logs, and traces through Prometheus, Loki, Tempo, and Grafana.',
    technologies: [
      'Java 21',
      'Spring Boot',
      'Docker',
      'Kubernetes',
      'OpenTelemetry',
      'Prometheus',
      'Grafana',
      'Loki',
      'Tempo',
      'GitHub Actions',
    ],
    link: 'https://github.com/Marouanemarhrani/observeflow',
  },
]

export const education = [
  {
    school: 'EPSI - Private School of Computer Science',
    degree: "Master's Degree in IT and Information Systems",
    dates: '2024 - 2026',
    logo: 'https://www.epsi.fr/images/logo-navbar.png',
    logoAlt: 'EPSI logo',
    description:
      'Focused on distributed systems, DevSecOps automation, cloud computing, network virtualization, service-oriented architectures, distributed architectures, and data processing.',
  },
  {
    school: 'EPSI - Private School of Computer Science',
    degree: "Bachelor's Degree in Computer Science and Networks",
    dates: '2023 - 2024',
    logo: 'https://www.epsi.fr/images/logo-navbar.png',
    logoAlt: 'EPSI logo',
    description:
      'Studied algorithms, C, C++, Java, object-oriented programming, system and network programming, web development, databases, operating systems, networks, and telecoms.',
  },
  {
    school: 'INSA Euro-Méditerranée',
    degree: 'Engineering Program in Information and Communication Systems',
    dates: '2021 - 2023',
    logo: 'https://upload.wikimedia.org/wikipedia/fr/5/54/Insaem_logo.png',
    logoAlt: 'INSA Euro-Méditerranée logo',
    description:
      'Scientific and engineering curriculum covering Java programming, Unix systems, hardware architecture, signal processing, automation, electronics, and IoT.',
  },
]

export const experience = [
  {
    company: 'Forum Toulouse Technologies',
    role: 'DevSecOps and Cloud Engineer - Final-Year Internship',
    dates: 'April 2026 - Present',
    location: 'Toulouse, France',
    logo: 'https://ftt24.forum-toulouse.fr/wp-content/uploads/2024/02/cropped-logo_transparent-83x77.png',
    logoAlt: 'Forum Toulouse Technologies logo',
    description:
      'Final-year internship focused on DevSecOps and cloud engineering: contributing to CI/CD pipeline design, improvement, and security; deploying containerized applications with Docker and Kubernetes on Linux environments; and automating AWS cloud infrastructure with Terraform.',
    technologies: ['CI/CD', 'Docker', 'Kubernetes', 'Linux', 'AWS', 'Terraform'],
  },
  {
    company: 'Digitalio',
    role: 'DevSecOps and Cloud Engineer - Internship',
    dates: 'January 2026 - March 2026',
    location: 'Toulouse, France',
    logo: 'https://ftt24.forum-toulouse.fr/wp-content/uploads/2024/09/digitalio_maroc_logo.jpg',
    logoAlt: 'Digitalio logo',
    description:
      'Automated deployment of an internal application through CI/CD pipelines, improving environment reproducibility and delivery flow. Built and maintained GitHub Actions workflows, containerized backend and frontend services with Docker, deployed to Kubernetes on AWS with Helm and Argo CD, integrated SAST/DAST vulnerability scanning, wrote Terraform and Kubernetes YAML manifests, developed a SQL data-processing component, and implemented monitoring with Prometheus, Grafana, and AWS CloudWatch.',
    technologies: [
      'Spring Boot',
      'Angular',
      'SQL',
      'Docker',
      'Kubernetes',
      'AWS',
      'Linux',
      'GitHub Actions',
      'Terraform',
      'Prometheus',
      'Grafana',
      'CloudWatch',
      'Git',
    ],
  },
]

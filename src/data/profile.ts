export interface ContactLinks {
  email: string
  phone: string
  location: string
  linkedin: string
  linkedinLabel: string
}

export interface EducationItem {
  id: string
  level: string
  institution: string
  period?: string
  score: string
  isPrimary?: boolean
}

export interface SkillGroup {
  category: string
  items: string[]
}

export interface ProjectItem {
  id: string
  sectionLabel: string
  title: string
  subtitle?: string
  highlights: string[]
  technologies: string[]
}

export interface ExtracurricularItem {
  id: string
  role: string
  organization?: string
  description: string
}

export interface LanguageItem {
  name: string
  proficiency: string
}

export interface CertificateItem {
  id: string
  title: string
}

export interface ProfileData {
  initials: string
  name: string
  headline: string
  availability: string
  summary: string
  contact: ContactLinks
  education: EducationItem[]
  skills: SkillGroup[]
  projects: ProjectItem[]
  extracurricular: ExtracurricularItem[]
  competencies: string[]
  languages: LanguageItem[]
  certificates: CertificateItem[]
}

/**
 * Central resume & portfolio data for SHIYAMALA V.
 * Edit this file to update any section of the portfolio or printed PDF resume.
 */
export const profileData: ProfileData = {
  initials: 'SV',
  name: 'SHIYAMALA V',
  headline: 'Final-Year B.Sc. Computer Science Student • Aspiring Software Engineer',
  availability: 'Seeking Software Engineer / Entry-Level Developer Roles',
  summary:
    "Final-year B.Sc. Computer Science student with a strong foundation in programming (Python, Java, C) and web technologies (HTML, JavaScript), along with database knowledge in MySQL. Hands-on experience applying statistical methods to real-world data through academic research. Active member of the college's technical club with strong problem-solving, teamwork, and communication skills. Seeking a Software Engineer role to apply technical and analytical skills in a professional environment.",
  contact: {
    location: 'Chennai, Tamil Nadu',
    phone: '7358370599',
    email: 'shiyamalavelayudham@gmail.com',
    linkedin: 'https://www.linkedin.com/in/shiyamala-velayudham',
    linkedinLabel: 'linkedin.com/in/shiyamala-velayudham',
  },
  education: [
    {
      id: 'edu-bsc',
      level: 'B.Sc. Computer Science',
      institution: 'Prince Shri Venkateshwara Arts and Science College',
      period: '2024 - 2027 (Expected)',
      score: 'CGPA: 87.2%',
      isPrimary: true,
    },
    {
      id: 'edu-12',
      level: 'Higher Secondary (12th)',
      institution: 'Jans Matriculation Higher Secondary School',
      score: 'Score: 404/600 (67.3%)',
    },
    {
      id: 'edu-10',
      level: 'Secondary (10th)',
      institution: 'Jans Matriculation Higher Secondary School',
      score: 'Score: 412/500 (82.4%)',
    },
  ],
  skills: [
    {
      category: 'Programming Languages',
      items: ['Python', 'Java', 'C'],
    },
    {
      category: 'Web Technologies',
      items: ['HTML', 'CSS', 'JavaScript'],
    },
    {
      category: 'Database',
      items: ['MySQL'],
    },
    {
      category: 'Tools',
      items: ['MS Excel', 'SPSS'],
    },
  ],
  projects: [
    {
      id: 'proj-anova',
      sectionLabel: 'Academic Project',
      title: 'Statistical Analysis of Plant Growth Using ANOVA',
      subtitle: 'Academic Research Project | Statistics',
      highlights: [
        'Designed and conducted a 3-day comparative experiment measuring growth parameters (leaf count, height) across three spinach varieties under different manure treatments.',
        'Collected and organized quantitative data across multiple variables (spinach type, manure type, time) for statistical analysis.',
        'Applied one-way and factorial ANOVA techniques using Python scripts and SPSS to test for statistically significant differences in plant growth between treatment groups.',
        'Used MS Excel for data organization, summary statistics, and result visualization.',
        'Interpreted statistical output to draw conclusions on the effect of manure type on plant growth, strengthening data analysis and research documentation skills.',
        'Created a digital portfolio website using Front end development with language of HTML, CSS, Javascript.',
      ],
      technologies: ['Python', 'SPSS', 'MS Excel', 'ANOVA', 'Statistics'],
    },
    {
      id: 'proj-website',
      sectionLabel: 'Website',
      title: 'Digital Portfolio Website',
      subtitle: 'Front-End Web Development',
      highlights: [
        'Created a digital portfolio website using Front end development with language of HTML, CSS, Javascript.',
      ],
      technologies: ['HTML', 'CSS', 'JavaScript'],
    },
  ],
  extracurricular: [
    {
      id: 'extra-club',
      role: 'Member, CS-Tekne Club',
      organization: 'Prince Shri Venkateshwara Arts and Science College',
      description:
        'Active member of the departmental technical club, participating in tech events and peer learning activities that strengthened collaboration and communication skills.',
    },
    {
      id: 'extra-sports',
      role: 'Kho Kho Player',
      description:
        'Represented the college in inter-college sports events and developed teamwork, discipline and leadership skills through regular practice and participation.',
    },
  ],
  competencies: [
    'Communication',
    'Teamwork',
    'Problem-Solving',
    'Leadership',
    'Adaptability',
    'Time Management',
  ],
  languages: [
    { name: 'Tamil', proficiency: 'Native' },
    { name: 'English', proficiency: 'Professional Proficiency' },
    { name: 'Hindi', proficiency: 'Basics' },
  ],
  certificates: [
    {
      id: 'cert-sih',
      title: 'Participation certificate in SIH (Smart Indian Hackathon)',
    },
    {
      id: 'cert-ideathon',
      title: 'Second prize in Ideathon showcase event',
    },
    {
      id: 'cert-paper',
      title: 'Participation certificate in paper presentation events',
    },
  ],
}

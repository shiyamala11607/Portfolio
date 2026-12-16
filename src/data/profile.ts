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
    'Final-year B.Sc. Computer Science student with a strong foundation in Python, Java, C, HTML, JavaScript and MySQL. Experienced in applying statistical methods to academic research and building practical web and computer-vision projects. Active technical-club member with problem-solving, teamwork and communication skills. Seeking an entry-level Software Engineer role.',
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
      period: '2024–2027 (Expected)',
      score: 'CGPA: 87.2%',
      isPrimary: true,
    },
    {
      id: 'edu-12',
      level: 'Higher Secondary (12th)',
      institution: 'Jans Matriculation Higher Secondary School',
      score: '67.3%',
    },
    {
      id: 'edu-10',
      level: 'Secondary (10th)',
      institution: 'Jans Matriculation Higher Secondary School',
      score: '82.4%',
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
      subtitle: 'Academic Research | Statistics',
      highlights: [
        'Designed and conducted a 3-day comparative experiment measuring leaf count and height across three spinach varieties under different manure treatments.',
        'Collected and organized quantitative data across spinach type, manure type and time for statistical analysis.',
        'Applied one-way and factorial ANOVA using Python scripts and SPSS to test for significant differences between treatment groups.',
        'Used MS Excel for data organization, summary statistics and visualization; interpreted results on the effect of manure type on plant growth.',
      ],
      technologies: ['Python', 'SPSS', 'MS Excel', 'ANOVA', 'Statistics'],
    },
    {
      id: 'proj-alert',
      sectionLabel: 'Academic Project',
      title: 'AI-Based Detection and Automatic Alert System',
      subtitle: 'Computer Vision | Security Prototype',
      highlights: [
        'Developed a webcam-based security prototype to identify potentially unattended bags in monitored public areas.',
        'Used Python to coordinate the program, OpenCV to capture and process video frames, and an Ultralytics YOLO model to detect supported object classes.',
        'Implemented object tracking and state management to follow detected objects and record their positions and stationary duration.',
        'When a bag remains stationary for a configured waiting period and no person is considered nearby by the program logic, the system displays an on-screen warning and attempts an audible alert using Windows winsound.',
        'The terminal screenshot confirms “ALERT: Possible unattended object!” Audible output and end-to-end detection performance still require verification on the target laptop. The prototype supports operator attention only; it does not determine danger or replace human judgement and established emergency procedures.',
      ],
      technologies: ['Python', 'OpenCV', 'Ultralytics YOLO', 'Object Tracking', 'winsound'],
    },
    {
      id: 'proj-website',
      sectionLabel: 'Website',
      title: 'Digital Portfolio Website',
      subtitle: 'Front-End Web Development',
      highlights: [
        'Created a digital portfolio website using front-end development with HTML, CSS and JavaScript.',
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
        'Participated in departmental technical events and peer-learning activities, strengthening collaboration and communication skills.',
    },
    {
      id: 'extra-sports',
      role: 'Kho Kho Player',
      description:
        'Represented the college in inter-college sports events and developed teamwork, discipline and leadership through regular practice and participation.',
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
    {
      id: 'cert-cyber',
      title: 'Cyber Job Simulation',
    },
    {
      id: 'cert-ai-workplace',
      title: 'Using AI in the Workplace Job Simulation',
    },
  ],
}

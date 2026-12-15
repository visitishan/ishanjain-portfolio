export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  location: string;
  domain?: string;
  isEarly?: boolean;
  highlights: string[];
  stack?: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface ProjectSummary {
  name: string;
  tagline: string;
  url?: string;
  stack: string[];
}

export interface HonorItem {
  title: string;
  subtitle?: string;
  documentPath?: string;
}

export interface ResumeData {
  name: string;
  headline: string;
  location: string;
  email: string;
  website: string;
  github: string;
  linkedin: string;
  summary: string;
  experience: ExperienceItem[];
  education: EducationItem[];
  skills: SkillGroup[];
  selectedProjects: ProjectSummary[];
  honors: HonorItem[];
  languages: string[];
}

export const resumeData: ResumeData = {
  name: 'Ishan Jain',
  headline: 'Tech Lead — Data Engineer | Applied AI & GenAI | M.Tech (BITS Pilani)',
  location: 'Mumbai, India',
  email: 'visitishan@gmail.com',
  website: 'https://ishanja.in',
  github: 'https://github.com/visitishan',
  linkedin: 'https://www.linkedin.com/in/visitishan',
  summary:
    'Data Engineer and Tech Lead with 9+ years of experience architecting scalable ETL pipelines, enterprise data warehouses, and applied AI/ML solutions across banking & finance, luxury automotive, and enterprise cloud domains. M.Tech in Data Science & Engineering from BITS Pilani, currently driving enterprise AI adoption and modern data platform engineering.',
  experience: [
    {
      company: 'FirstRand Group',
      role: 'Tech Lead — Data Engineer',
      period: 'Sep 2021 – Present',
      location: 'Banking & Finance',
      highlights: [
        'Architecting and optimizing complex ETL/data pipelines across multi-system enterprise data architectures.',
        'Driving recent AI adoption and LLM integration initiatives to modernize engineering workflows and data capabilities.',
        'Serving as Data Warehouse DBA — owning database architecture, performance tuning, data quality checks, and stakeholder health reporting.',
        'Leading data engineering across ML model lifecycles in close collaboration with Data Scientists, Analysts, and Data Architects.',
        'Mentoring engineers on database design, automation scripting, and production data reliability.',
      ],
      stack: ['Microsoft Fabric', 'Python', 'SQL', 'ETL/ELT', 'Generative AI', 'LLMs', 'Data Warehousing'],
    },
    {
      company: 'Accenture',
      role: 'Analytics and Modeling Analyst',
      period: 'Apr 2019 – Sep 2021',
      location: 'Mumbai, India',
      highlights: [
        'Served as Data Scientist & Data Engineer for global automotive brands (BMW, BMW Motorrad, MINI) and AstraZeneca (Tealium CDP).',
        'Built visitor segmentation models, product recommendation systems, and NLP sentiment scoring pipelines for customer feedback.',
        'Engineered a custom Python library for user navigation path probability & attribution analysis.',
        'Developed ETL pipelines from scratch in Python, managed data warehousing/DBA tasks, and shipped CLI/GUI/web internal tools.',
      ],
      stack: ['Python', 'NLP', 'Recommendation Systems', 'PostgreSQL', 'Tealium CDP', 'REST APIs'],
    },
    {
      company: 'DXC Technology',
      role: 'Product Developer | SDE - I',
      period: 'Nov 2017 – Mar 2019',
      location: 'Mumbai, India',
      highlights: [
        'Built new product features and enhancements for a cloud-based enterprise insurance platform.',
        'Automated financial data report generation, batch job scheduling, RCA, and production issue resolution.',
      ],
      stack: ['IBM i / AS400', 'DB2', 'CL Programming', 'SQL', 'Cloud Computing'],
    },
    {
      company: 'NotesCloud.in',
      role: 'Co-Creator & Web Developer',
      period: 'Jan 2015 – Jun 2018',
      location: 'Bhopal, India',
      isEarly: true,
      highlights: [
        'Built a bootstrapped Ed-Tech web platform enabling university students to share study materials and collaborate across colleges.',
      ],
      stack: ['PHP', 'MySQL', 'HTML/CSS', 'JavaScript'],
    },
    {
      company: 'Durend Controls',
      role: 'SDE Intern',
      period: 'Jul 2016 – Dec 2016',
      location: 'Bhopal, India',
      isEarly: true,
      highlights: [
        'Developed and enhanced custom data reporting & management software for Lupin Limited and built the company website.',
      ],
      stack: ['VB.NET', 'SQL', 'HTML/CSS', 'Google Analytics'],
    },
  ],
  education: [
    {
      degree: 'M.Tech — Data Science and Engineering',
      institution: 'Birla Institute of Technology and Science (BITS), Pilani',
      period: '2022 – 2024',
    },
    {
      degree: 'B.E. — Information Technology',
      institution: 'Rajiv Gandhi Proudyogiki Vishwavidyalaya (RGPV), Bhopal',
      period: '2013 – 2017',
    },
  ],
  skills: [
    {
      category: 'Data Engineering & Storage',
      items: [
        'Python',
        'SQL',
        'PySpark',
        'ETL / ELT Pipelines',
        'Microsoft Fabric',
        'Snowflake',
        'Redshift',
        'PostgreSQL',
        'DB2',
        'Apache Airflow',
        'Kafka',
        'Data Warehousing & DBA',
      ],
    },
    {
      category: 'AI, ML & Analytics',
      items: [
        'Generative AI',
        'Large Language Models (LLMs)',
        'NLP & Sentiment Analysis',
        'Recommendation Systems',
        'PyTorch',
        'TensorFlow',
        'FastAPI',
        'Markov / Probabilistic Modeling',
      ],
    },
    {
      category: 'Cloud & Platform',
      items: ['AWS', 'Azure', 'GCP', 'Docker', 'Kubernetes', 'Linux / RHEL', 'Git', 'CI/CD'],
    },
  ],
  selectedProjects: [
    {
      name: 'Navigation Path Prediction & Probability',
      tagline:
        'Python library for sequence probability estimation, Markov attribution modeling, and AI agent trajectory analysis using DTMCs.',
      url: 'https://github.com/visitishan/Navigation-path-prediction-and-probability',
      stack: ['Python', 'DTMC', 'Probabilistic Modeling'],
    },
    {
      name: 'FileVerse',
      tagline:
        'Spatial 3D file browser transforming filesystem hierarchies into an interactive visual exploration environment.',
      url: 'https://github.com/visitishan/FileVerse',
      stack: ['TypeScript', '3D Spatial UI'],
    },
    {
      name: 'regexml & regex-xml-rust',
      tagline: 'Lightweight, fault-tolerant, text-first XML extraction libraries for Python and Rust.',
      url: 'https://github.com/visitishan/regexml',
      stack: ['Python', 'Rust', 'Parsing'],
    },
  ],
  honors: [
    {
      title: 'AIR-3 @ National Science Exhibition',
      subtitle: 'Department of Science & Technology, Govt. of India',
    },
    {
      title: 'Microsoft Research India — Letter of Appreciation',
      subtitle: 'Digital Marketing Intern, Massively Empowered Classroom Program',
      documentPath: 'documents/mec_letter.pdf',
    },
  ],
  languages: ['English (Full Professional)', 'Hindi (Native)', 'German (Limited Working)'],
};

export type ProjectCategory = 'All' | 'AI & ML' | 'Desktop & Tools' | 'Dashboards';

export interface ProjectSpec {
  label: string;
  value: string;
  accent?: 'lime' | 'cobalt';
}

export interface ProjectItem {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'All'>;
  summary: string;
  focusArea: string;
  architectureSteps: string[];
  highlights: string[];
  specs: ProjectSpec[];
  stack: string[];
  githubUrl: string;
  liveUrl?: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  score: string;
  level: string;
}

export interface CertificationItem {
  issuer: string;
  title: string;
  focus: string;
}

export interface SkillDomain {
  id: 'ai' | 'web' | 'core';
  label: string;
  code: string;
  headline: string;
  description: string;
  groups: {
    name: string;
    items: string[];
  }[];
}

export const PORTFOLIO = {
  profile: {
    name: 'Angesh Karthik S',
    initials: 'AK',
    handle: 'angesh.dev',
    roleTitle: 'Software Developer · AI/ML & Data Analytics',
    targetRoles: [
      'Software Developer (SDE)',
      'AI / ML Engineer',
      'Data Analytics / Data Analyst',
      'Full-Stack Developer',
    ],
    location: 'Coimbatore, Tamil Nadu',
    availability: 'B.E. CSE (2024–2028) · Open for Internships & Placements',
    heroHeadlineLead: 'Building full-stack,',
    heroHeadlineSerif: 'intelligent',
    heroHeadlineTail: 'and desktop software.',
    heroSubcopy:
      'Computer Science undergraduate with a foundation in data structures and algorithms and hands-on experience building full-stack, desktop, and data applications with React, TypeScript, Python, and FastAPI. Project work spans machine learning with SHAP explainability, LLM-powered market analytics, and interactive dashboards.',
    email: 'angeshkarthik73@gmail.com',
    phone: '9500894799',
    resumeUrl: '/resume.pdf',
    links: {
      github: 'https://github.com/Angeshkarthik',
      linkedin: 'https://linkedin.com/in/angeshkarthik',
      leetcode: 'https://leetcode.com/u/angeshkarthik',
    },
    recruiterSnapshot: [
      { label: 'Degree & CGPA', value: 'B.E. CSE (2024–2028) · CGPA 7.7/10' },
      { label: 'Diploma Foundation', value: 'Diploma in CSE · 88.2% (2022–2025)' },
      { label: 'DSA & Coding', value: '200+ LeetCode Problems Solved' },
      { label: 'Core Stack', value: 'Python, React, TypeScript, FastAPI, ML/SHAP' },
    ],
  },

  telemetryStats: [
    { label: 'LEETCODE DSA', value: '200+', sub: 'Arrays, Strings, Recursion, Trees' },
    { label: 'PROJECTS BUILT', value: '4', sub: 'ML, Desktop IDE, FinTech AI, UI' },
    { label: 'CERTIFICATIONS', value: '4', sub: 'IBM, Salesforce, Oracle, Infosys' },
    { label: 'DIPLOMA CSE', value: '88.2%', sub: 'B.E. CSE CGPA 7.7 / 10' },
  ],

  projects: [
    {
      id: 'churnsight',
      code: 'PRJ-01',
      title: 'ChurnSight',
      subtitle: 'Customer Churn Prediction & SHAP Explainability Platform',
      category: 'AI & ML',
      summary:
        'Machine learning pipeline predicting telecom customer churn on the IBM Telco Customer Churn dataset, paired with SHAP explainability and a FastAPI + React interface.',
      focusArea:
        'Combining accurate Gradient Boosting churn prediction with transparent per-customer feature attribution so teams understand why a customer is at risk.',
      architectureSteps: [
        'Data preprocessing & feature engineering on the IBM Telco Customer Churn dataset',
        'Model training & selection using scikit-learn Gradient Boosting',
        'SHAP explainability layer computing feature-level attributions per prediction',
        'FastAPI inference backend serving a React + Vite risk exploration UI',
      ],
      highlights: [
        'End-to-end pipeline covering preprocessing, feature engineering, and Gradient Boosting model selection.',
        'Integrated SHAP explainability to interpret individual customer churn predictions.',
        'Built a full-stack FastAPI + React interface for interactively exploring customer churn risk.',
      ],
      specs: [
        { label: 'Dataset', value: 'IBM Telco', accent: 'cobalt' },
        { label: 'Model', value: 'GradBoost', accent: 'lime' },
        { label: 'Explainability', value: 'SHAP', accent: 'lime' },
      ],
      stack: ['Python', 'scikit-learn', 'Gradient Boosting', 'SHAP', 'FastAPI', 'React', 'Vite'],
      githubUrl: 'https://github.com/Angeshkarthik/ChurnSight',
      liveUrl: 'https://churn-sight.vercel.app',
    },
    {
      id: 'coden',
      code: 'PRJ-02',
      title: 'Coden',
      subtitle: 'Offline Code Execution Environment',
      category: 'Desktop & Tools',
      summary:
        'Offline-first desktop coding environment combining an integrated Monaco code editor with local code execution so programs can be written and run without internet access.',
      focusArea:
        'Delivering a responsive, distraction-free multi-language developer IDE that runs reliably on local machines with zero cloud dependency.',
      architectureSteps: [
        'Desktop shell powered by Electron with local process management',
        'Monaco Editor integration for syntax highlighting and multi-language editing',
        'Local execution bridge running user code directly on the host runtime',
        'React + TypeScript workspace UI tailored for developer ergonomics',
      ],
      highlights: [
        'Combined an integrated Monaco Editor with local code execution for true offline-first workflows.',
        'Designed a developer-focused interface with Electron, React, and TypeScript for multi-language coding.',
      ],
      specs: [
        { label: 'Runtime', value: 'Offline', accent: 'lime' },
        { label: 'Editor', value: 'Monaco', accent: 'cobalt' },
        { label: 'Target', value: 'Electron', accent: 'lime' },
      ],
      stack: ['Electron', 'React', 'TypeScript', 'Monaco Editor'],
      githubUrl: 'https://github.com/Angeshkarthik',
    },
    {
      id: 'ai-stock-assistant',
      code: 'PRJ-03',
      title: 'AI Stock Market Assistant',
      subtitle: 'Technical Analysis & LLM-Powered Market Insights',
      category: 'AI & ML',
      summary:
        'Interactive Streamlit dashboard pulling live/historical market data via yfinance, rendering Plotly technical views (RSI & EMA), and generating LLM-powered trend insights.',
      focusArea:
        'Bridging quantitative technical indicators with natural-language LLM reasoning inside a fast, exploratory market analytics dashboard.',
      architectureSteps: [
        'Automated historical & market data ingestion via yfinance and Pandas',
        'Technical indicator computation implementing RSI and EMA signals',
        'Interactive Plotly financial charts and technical-analysis dashboard views',
        'LLM API integration generating natural-language summaries of market trends',
      ],
      highlights: [
        'Built an interactive Streamlit dashboard fetching market data with yfinance and rendering Plotly visualizations.',
        'Implemented RSI and EMA technical indicators alongside LLM API integration for natural-language trend insights.',
      ],
      specs: [
        { label: 'Data Feed', value: 'yfinance', accent: 'cobalt' },
        { label: 'Signals', value: 'RSI · EMA', accent: 'lime' },
        { label: 'Reasoning', value: 'LLM API', accent: 'lime' },
      ],
      stack: ['Python', 'Streamlit', 'Plotly', 'yfinance', 'Pandas', 'LLM API'],
      githubUrl: 'https://github.com/Angeshkarthik',
    },
    {
      id: 'student-skill-tracker',
      code: 'PRJ-04',
      title: 'Student Skill Tracker',
      subtitle: 'DSA, Technical Skills & Placement Readiness Dashboard',
      category: 'Dashboards',
      summary:
        'Web-based analytics dashboard to track DSA practice, technical skill growth, projects, and overall placement readiness using reusable React components and Recharts.',
      focusArea:
        'Giving students a clear visual feedback loop on coding consistency, project milestones, and interview preparedness.',
      architectureSteps: [
        'Modular state & tracking schema for DSA, technical skills, and projects',
        'Reusable React + Vite component architecture for rapid UI updates',
        'Interactive Recharts visualizations mapping skill progress and readiness',
      ],
      highlights: [
        'Built a structured dashboard tracking DSA progress, technical skills, projects, and placement readiness.',
        'Developed reusable React components paired with interactive Recharts visualizations.',
      ],
      specs: [
        { label: 'Charts', value: 'Recharts', accent: 'cobalt' },
        { label: 'Frontend', value: 'React+Vite', accent: 'lime' },
        { label: 'Focus', value: 'Placement', accent: 'lime' },
      ],
      stack: ['React', 'Vite', 'Recharts'],
      githubUrl: 'https://github.com/Angeshkarthik/student-skill-tracker',
      liveUrl: 'https://student-skill-tracker-pearl.vercel.app',
    },
  ] as ProjectItem[],

  education: [
    {
      id: 'be-cse',
      degree: 'B.E. Computer Science and Engineering',
      institution: 'Bannari Amman Institute of Technology',
      period: '2024 — 2028',
      score: 'CGPA: 7.7 / 10',
      level: 'Undergraduate',
    },
    {
      id: 'diploma-cse',
      degree: 'Diploma in Computer Science and Engineering',
      institution: 'Sri Ramakrishna Polytechnic College',
      period: '2022 — 2025',
      score: '88.2%',
      level: 'Diploma',
    },
    {
      id: 'class-x',
      degree: 'Class X (Matriculation)',
      institution: 'Infant Jesus Convent Matric. Hr. Sec. School, Tamil Nadu',
      period: '2021 — 2022',
      score: '67.2%',
      level: 'Secondary',
    },
  ] as EducationItem[],

  certifications: [
    {
      issuer: 'Salesforce',
      title: 'Agentic AI Agentforce (Innovator)',
      focus: 'Agentic AI Workflows',
    },
    {
      issuer: 'Oracle',
      title: 'Artificial Intelligence and Cloud Infrastructure',
      focus: 'AI & Cloud Foundations',
    },
    {
      issuer: 'IBM Cognitive',
      title: 'Python 101 for Data Science',
      focus: 'Data Science & Python',
    },
    {
      issuer: 'Infosys Springboard',
      title: 'AI Foundation Certification',
      focus: 'Artificial Intelligence',
    },
  ] as CertificationItem[],

  skillDomains: [
    {
      id: 'ai',
      label: 'AI, ML & Data Analytics',
      code: 'MOD-01',
      headline: 'Predictive modeling, explainable AI, and LLM-powered analytics.',
      description:
        'Hands-on experience building end-to-end machine learning pipelines, interpreting model predictions with SHAP, integrating LLM APIs, and visualizing financial & tabular datasets.',
      groups: [
        {
          name: 'AI & Intelligent Systems',
          items: [
            'AI/ML Fundamentals',
            'scikit-learn',
            'Gradient Boosting',
            'SHAP Explainability',
            'LLM API Integration',
            'OpenCV',
          ],
        },
        {
          name: 'Data Analysis & Visualization',
          items: ['Pandas', 'Plotly', 'Recharts', 'yfinance', 'CSV Data Handling'],
        },
      ],
    },
    {
      id: 'web',
      label: 'Web, API & Desktop Apps',
      code: 'MOD-02',
      headline: 'Full-stack web interfaces, Python APIs, and offline desktop software.',
      description:
        'Building responsive React + TypeScript frontends, Python/Node backends, data apps in Streamlit, and local-first desktop tools with Electron and Monaco Editor.',
      groups: [
        {
          name: 'Frontend & Desktop',
          items: ['React', 'Vite', 'TypeScript', 'Electron', 'Monaco Editor', 'Streamlit'],
        },
        {
          name: 'Backend & APIs',
          items: ['FastAPI', 'Flask', 'Node.js', 'Express.js'],
        },
      ],
    },
    {
      id: 'core',
      label: 'Languages, DSA & Databases',
      code: 'MOD-03',
      headline: 'Strong programming fundamentals backed by 200+ solved LeetCode problems.',
      description:
        'Solid grounding in C, Java, Python, and SQL alongside relational/NoSQL databases and Git-based collaborative workflows.',
      groups: [
        {
          name: 'Languages & DSA',
          items: [
            'Python',
            'Java',
            'C',
            'SQL',
            'Arrays & Strings',
            'Recursion',
            'Basic Trees',
            '200+ LeetCode Solved',
          ],
        },
        {
          name: 'Databases & Developer Tools',
          items: ['MySQL', 'SQLite', 'MongoDB', 'Git', 'GitHub'],
        },
      ],
    },
  ] as SkillDomain[],
};

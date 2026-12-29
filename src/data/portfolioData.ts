export type ProjectCategory = 'All' | 'Full-Stack' | 'AI & Backend' | 'Web Apps' | 'Java';

export interface ProjectItem {
  id: string;
  title: string;
  shortTitle: string;
  category: Exclude<ProjectCategory, 'All'>;
  featured: boolean;
  year: string;
  sourceLabel: string;
  summary: string;
  overview: string;
  highlights: string[];
  stack: string[];
  liveUrl?: string;
  repoUrl?: string;
  visualType:
    | 'schemes'
    | 'legal'
    | 'decision'
    | 'blog'
    | 'instagram'
    | 'expense'
    | 'contact-api'
    | 'weather'
    | 'utilities';
  metrics?: { label: string; value: string }[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  focus: string;
  bullets: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  scoreLabel: string;
  scoreValue: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  category: string;
}

export const PROFILE = {
  name: 'Pavithra B',
  shortName: 'Pavithra B',
  role: 'Entry-Level Software Engineer',
  headline: 'Building dependable APIs, full-stack web apps, and practical AI tools.',
  summary:
    'B.E. Electronics and Communication Engineering graduate (2026) with hands-on internship experience building, integrating, and debugging REST APIs and responsive web applications using Java, Spring Boot, React, JavaScript, and MySQL. Experienced in API documentation, prompt engineering evaluation, and Git-based team delivery.',
  focusNote:
    'Eager to contribute to software engineering, backend API development, cloud contact center implementation, and cloud communication platform integrations.',
  phone: '+91-9025064760',
  email: 'pavithrabalaraman.b@gmail.com',
  location: 'Tamil Nadu, India',
  linkedinUrl: 'https://linkedin.com/in/b-pavithra-70a688272',
  githubUrl: 'https://github.com/pavithra-0313',
  resumeUrl: '/assets/aistudio/Pavithra_B_10fd2d3d.pdf',
  resumeFileName: 'Pavithra_B_Resume.pdf',
};

export const PROOF_METRICS = [
  { value: '8.6', unit: '/ 10', label: 'B.E. ECE CGPA · Class of 2026' },
  { value: '2', unit: 'Roles', label: 'Engineering & AI Internships' },
  { value: '9', unit: 'Projects', label: 'Completed Apps & Backend Systems' },
  { value: '12', unit: 'Repos', label: 'Public Repositories on GitHub' },
];

export const MARQUEE_ITEMS = [
  'Java',
  'Spring Boot',
  'REST APIs',
  'React',
  'MySQL',
  'JavaScript',
  'JDBC',
  'HTML & CSS',
  'Prompt Engineering',
  'Git & GitHub',
  'Postman',
  'IntelliJ IDEA',
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'government-schemes',
    title: 'Government Schemes Finder (Scholarship Finder)',
    shortTitle: 'Scholarship Finder',
    category: 'Full-Stack',
    featured: true,
    year: '2026',
    sourceLabel: 'Resume · GitHub · Live',
    summary:
      'Bilingual (English & Tamil) web platform helping Indian students from school through doctoral research discover verified Central and Tamil Nadu scholarships, loans, and fee waivers.',
    overview:
      'Centralized, production-structured web application built with Spring Boot 3, React 18, and MySQL 8. Guides students through eligibility questions, scores matches with transparent rule explanations, generates printable document checklists, and tracks application deadlines.',
    highlights: [
      'Catalogs 47 verified Central Government and Tamil Nadu State welfare schemes across school, diploma/ITI, UG, PG, and doctoral research levels.',
      'Implements stateless JWT authentication with Spring Security, user registration, login, and saved scholarship profiles.',
      'Supports full bilingual switching between English and Tamil via react-i18next.',
      'Includes a rule-based eligibility scoring engine, Swagger/OpenAPI 3 docs, printable PDF document checklists, and a daily @Scheduled 7-day deadline reminder job.',
    ],
    stack: [
      'Java 17',
      'Spring Boot 3',
      'Spring Security (JWT)',
      'Spring Data JPA',
      'React 18',
      'Vite',
      'MySQL 8',
      'Docker Compose',
      'Swagger/OpenAPI',
    ],
    liveUrl: 'https://government-schemes-nine.vercel.app',
    repoUrl: 'https://github.com/pavithra-0313/government_schemes',
    visualType: 'schemes',
    metrics: [
      { label: 'Verified schemes', value: '47' },
      { label: 'Languages', value: 'EN / தமிழ்' },
    ],
  },
  {
    id: 'legal-document-explainer',
    title: 'Legal Document Explainer',
    shortTitle: 'Legal Explainer',
    category: 'AI & Backend',
    featured: true,
    year: '2026',
    sourceLabel: 'GitHub · Recent Build',
    summary:
      'Retrieval-augmented NLP pipeline that parses legal PDFs, classifies clauses, retrieves grounded excerpts via hybrid BM25 + FAISS search, and verifies generated plain-language explanations.',
    overview:
      'Designed as a modular FastAPI backend paired with a React + TypeScript interface. Separates ingestion, segmentation, classification, hybrid retrieval, generation, and verification into testable modules backed by SQLAlchemy and pytest.',
    highlights: [
      'Extracts and segments complex legal PDF text using PyMuPDF into structured, searchable clause units.',
      'Combines lexical BM25 ranking (rank-bm25) with dense semantic retrieval using Sentence Transformers and FAISS.',
      'Dedicated verification layer checks generated summaries against retrieved source passages to reduce unsupported claims.',
      'Responsive React, TypeScript, and Tailwind CSS frontend connected to typed FastAPI endpoints.',
    ],
    stack: [
      'Python',
      'FastAPI',
      'SQLAlchemy',
      'PyMuPDF',
      'FAISS',
      'BM25',
      'Sentence Transformers',
      'React',
      'TypeScript',
      'pytest',
    ],
    repoUrl: 'https://github.com/pavithra-0313/Legal_Document_Explainer',
    visualType: 'legal',
    metrics: [
      { label: 'Retrieval mode', value: 'BM25 + FAISS' },
      { label: 'Pipeline stages', value: '6 modules' },
    ],
  },
  {
    id: 'digital-decision-twin',
    title: 'Digital Decision Twin Application',
    shortTitle: 'Decision Twin',
    category: 'AI & Backend',
    featured: true,
    year: '2026',
    sourceLabel: 'Resume Project',
    summary:
      'Real-time simulation tool for modeling business decisions and replacing slow, error-prone spreadsheet scenario planning with RESTful backend services.',
    overview:
      'Built to evaluate multiple business strategies dynamically using structured MySQL persistence and documented REST endpoints. Enables side-by-side comparison of scenario parameters with consistent, repeatable API responses tested in Postman.',
    highlights: [
      'Designed RESTful APIs serving 10+ dynamic decision scenarios with structured JSON payloads.',
      'Integrated MySQL schema optimized for fast retrieval and comparison of scenario configurations.',
      'Validated endpoints, edge cases, and response contracts thoroughly using Postman and Git workflows.',
    ],
    stack: ['Java', 'Spring Boot', 'MySQL', 'REST APIs', 'Postman', 'Git'],
    visualType: 'decision',
    metrics: [
      { label: 'Dynamic scenarios', value: '10+' },
      { label: 'API testing', value: 'Postman' },
    ],
  },
  {
    id: 'blog-platform',
    title: 'Full-Stack Blog Platform',
    shortTitle: 'Blog Platform',
    category: 'Full-Stack',
    featured: false,
    year: '2026',
    sourceLabel: 'Resume Project',
    summary:
      'Full-stack publishing application featuring full CRUD operations across a React frontend, Spring Boot REST APIs, and MySQL database.',
    overview:
      'Clean separation between a responsive React client and a Spring Boot API layer. Focused on reducing redundant API requests and streamlining data fetching to deliver faster page load times for readers and authors.',
    highlights: [
      'Implemented create, read, update, and delete workflows for blog posts backed by MySQL.',
      'Connected React UI views to Spring Boot REST controllers with structured error handling.',
      'Optimized API calls between client and server to reduce unnecessary round-trips and improve page responsiveness.',
    ],
    stack: ['Java', 'Spring Boot', 'React', 'MySQL', 'REST APIs', 'Git'],
    visualType: 'blog',
  },
  {
    id: 'instagram-clone',
    title: 'Instagram Clone UI',
    shortTitle: 'Instagram Clone',
    category: 'Web Apps',
    featured: false,
    year: '2026',
    sourceLabel: 'GitHub',
    summary:
      'Modular React social feed application featuring posts, stories with an interactive story viewer, profile view, sidebar navigation, and account suggestions.',
    overview:
      'Structured into reusable React components (`Feed`, `Post`, `Stories`, `ViewStory`, `Profile`, `SideBar`, `Suggestion`) reading structured mock data from `db.json` to demonstrate clean component composition and client-side state.',
    highlights: [
      'Built dedicated modular components for feed posts, horizontal story rail, fullscreen story viewer, and user profiles.',
      'Wired asynchronous data fetching against a local JSON dataset (`db.json`) for posts, stories, and suggestions.',
      'Focused on crisp responsive layout alignment across feed and sidebar panels.',
    ],
    stack: ['React', 'JavaScript', 'CSS', 'JSON Data'],
    repoUrl: 'https://github.com/pavithra-0313/InstagramClone',
    visualType: 'instagram',
  },
  {
    id: 'expense-tracker',
    title: 'Personal Finance & Expense Tracker',
    shortTitle: 'Expense Tracker',
    category: 'Java',
    featured: false,
    year: '2026',
    sourceLabel: 'GitHub',
    summary:
      'Object-oriented Java finance tracking application that records income and expenses per account and generates structured financial reports.',
    overview:
      'Models core personal finance entities cleanly using OOP principles—inheritance, encapsulation, and separation of reporting logic across `Account`, `Transaction`, `Income`, `Expense`, `ReportGenerator`, and `SimpleFinancetracker`.',
    highlights: [
      'Architected clean class hierarchy with base `Transaction` extended by `Income` and `Expense`.',
      'Encapsulated balance calculation and transaction ledger management inside `Account`.',
      'Separated summary report generation into a dedicated `ReportGenerator` class.',
    ],
    stack: ['Java', 'OOP', 'Collections'],
    repoUrl: 'https://github.com/pavithra-0313/Expense-tracker',
    visualType: 'expense',
  },
  {
    id: 'contact-management-api',
    title: 'Spring Boot Contact Management API',
    shortTitle: 'Contact Manager',
    category: 'Full-Stack',
    featured: false,
    year: '2026',
    sourceLabel: 'GitHub · Task2 & LandingPage',
    summary:
      'Layered Spring Boot web backend implementing Controller–Service–Repository separation for persisting and handling user contact submissions.',
    overview:
      'Demonstrates standard enterprise Java layering (`Contact`, `ContactRepository`, `ContactService`, `ContactController`) paired with clean HTML/CSS submission and confirmation views.',
    highlights: [
      'Follows strict Spring Boot MVC layering with dedicated repository, service, and controller classes.',
      'Handles form submission routing and clean confirmation feedback via paired HTML/CSS templates.',
    ],
    stack: ['Java', 'Spring Boot', 'Spring Data JPA', 'HTML', 'CSS'],
    repoUrl: 'https://github.com/pavithra-0313/Task2',
    visualType: 'contact-api',
  },
  {
    id: 'weather-app',
    title: 'Weather Forecast Web App',
    shortTitle: 'Weather App',
    category: 'Web Apps',
    featured: false,
    year: '2025',
    sourceLabel: 'Resume · GitHub',
    summary:
      'Responsive weather application integrating the OpenWeather API with asynchronous fetch and async/await for smooth, non-blocking UI updates.',
    overview:
      'Built during the Prodigy InfoTech Web Development Internship to practice real-world REST API integration, graceful loading handling, and mobile-to-desktop responsive layout design.',
    highlights: [
      'Consumes live OpenWeather REST endpoints via asynchronous `fetch` and `async/await`.',
      'Maintains a responsive interface during network loading across desktop and mobile viewports.',
      'Delivered alongside a 4-developer team using Git branches and pull requests.',
    ],
    stack: ['HTML', 'CSS', 'JavaScript', 'OpenWeather API'],
    repoUrl: 'https://github.com/pavithra-0313/WeatherApp',
    visualType: 'weather',
  },
  {
    id: 'web-utilities-suite',
    title: 'Interactive Web Apps: Stopwatch, Tic-Tac-Toe & Landing Page',
    shortTitle: 'Web Utilities Suite',
    category: 'Web Apps',
    featured: false,
    year: '2025',
    sourceLabel: 'Resume · GitHub',
    summary:
      'Collection of three responsive front-end applications: a precision stopwatch web app, an interactive Tic-Tac-Toe game, and a responsive landing page.',
    overview:
      'Created with vanilla HTML, CSS, and JavaScript to strengthen core DOM manipulation, timer state management, game win-condition logic, and cross-device CSS responsiveness.',
    highlights: [
      'Stopwatch Web Application: accurate timer intervals with start, pause, reset, and responsive controls.',
      'Tic-Tac-Toe: turn-based game state, win/draw detection, and instant reset workflow.',
      'Responsive Landing Page: adaptive navigation and layout grids tested across mobile and desktop screens.',
    ],
    stack: ['HTML', 'CSS', 'JavaScript', 'Responsive Design'],
    repoUrl: 'https://github.com/pavithra-0313/StopWatchWebApplication',
    visualType: 'utilities',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'vridhi-tech',
    role: 'AI Prompt Engineer Intern',
    company: 'Vridhi Tech',
    period: 'Jul 2026 – Sep 2026',
    location: 'Internship',
    focus: 'LLM Prompt Architecture & Evaluation',
    bullets: [
      'Designed structured prompts (zero-shot, few-shot, chain-of-thought) for large language models, improving output relevance and consistency across summarization, Q&A, and content-generation tasks.',
      'Documented reusable prompt templates and system instructions with defined roles, constraints, and output formats in a shared prompt library to support team knowledge sharing.',
      'Tested model responses against set criteria, identified hallucinations and edge cases, and resolved them through repeated refinement to improve accuracy.',
    ],
  },
  {
    id: 'prodigy-infotech',
    role: 'Web Development Intern',
    company: 'Prodigy InfoTech',
    period: 'Nov 2024',
    location: 'Internship',
    focus: 'Responsive Front-End & API Integration',
    bullets: [
      'Developed 3+ responsive web applications using HTML, CSS, and JavaScript, ensuring cross-device compatibility on mobile and desktop.',
      'Integrated the OpenWeather API into a weather app using asynchronous fetch and async/await to keep the interface responsive during data loading.',
      'Collaborated with a team of 4 developers using Git, managing branches and pull requests.',
    ],
  },
];

export const SKILL_GROUPS = [
  {
    title: 'Languages',
    description: 'Core languages used across coursework, APIs, and shipped projects.',
    items: ['Java', 'JavaScript', 'MySQL / SQL', 'HTML5', 'CSS3'],
  },
  {
    title: 'Frameworks & Libraries',
    description: 'Application frameworks for REST backends and component-driven UIs.',
    items: ['Spring Boot', 'JDBC', 'React'],
  },
  {
    title: 'Database',
    description: 'Relational data modeling, querying, and persistence.',
    items: ['MySQL'],
  },
  {
    title: 'Lifecycle & Tools',
    description: 'Everyday engineering workflow, version control, and API testing.',
    items: ['Git', 'GitHub', 'Postman', 'IntelliJ IDEA', 'VS Code'],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: 'B.E. Electronics and Communication Engineering',
    institution: 'Sri Venkateswaraa College of Technology',
    period: '2022 – 2026',
    scoreLabel: 'CGPA',
    scoreValue: '8.6 / 10',
  },
  {
    degree: 'Higher Secondary Certificate (HSC)',
    institution: 'Kuyilappalayam Higher Secondary School',
    period: '2022',
    scoreLabel: 'Score',
    scoreValue: '89.33%',
  },
  {
    degree: 'Secondary School Leaving Certificate (SSLC)',
    institution: 'Kuyilappalayam Higher Secondary School',
    period: '2020',
    scoreLabel: 'Score',
    scoreValue: '95.4%',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: 'Java Programming',
    issuer: 'CodeChef',
    category: 'Programming',
  },
  {
    title: 'Java Object-Oriented Programming',
    issuer: 'Udemy',
    category: 'Backend & OOP',
  },
  {
    title: 'Full Stack Web Development',
    issuer: 'Udemy',
    category: 'Web Engineering',
  },
  {
    title: 'SQL Database Management',
    issuer: 'Udemy',
    category: 'Databases',
  },
  {
    title: '3rd Prize, Poster Presentation',
    issuer: 'SIT SCIHUM 23 National Level Symposium',
    category: 'Recognition',
  },
];

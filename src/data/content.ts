export interface Experience {
  company: string
  role: string
  dates: string
  location: string
  achievements: string[]
  stack: string[]
  pending?: string[]
}

interface ProjectImage { src: string; alt: string; width: number; height: number; caption?: string }

export interface Project {
  slug: string
  name: string
  platform: 'mobile' | 'web' | 'other'
  pitch: string
  role: string
  problem: string
  solution: string
  stack: string[]
  metrics: string[]
  architecture?: string
  links: { live?: string; github?: string; store?: string; results?: string }
  media: { glyph: 'clock' | 'notes' | 'signal' | 'search' | 'records' | 'plus'; icon?: string; cover: ProjectImage | null; screenshots?: ProjectImage[] }
  pending?: string[]
  placeholder?: boolean
}

interface PortfolioSkill { name: string; icon?: string; tier?: 'cyan' | 'amber' }
interface SkillDomain { domain: string; subtitle: string; group: string; icon: string; skills: PortfolioSkill[] }

const github = 'https://github.com/BusaSaiTeja'

function projectSlot(slug: string, name: string, platform: Project['platform']): Project {
  return {
    slug, name, platform, placeholder: true,
    pitch: '', role: '', problem: '', solution: '', stack: [], metrics: [], links: {},
    media: { glyph: 'plus', cover: null },
    pending: ['Project name, pitch, role, problem, solution, stack, metrics, media, and approved links'],
  }
}

const projects: Project[] = [
  {
    slug: 'timesheets', name: 'Enterprise Timesheets', platform: 'mobile',
    pitch: 'A Flutter timesheet client with offline drafts and an Oracle APEX approval portal.',
    role: 'Mobile and enterprise application development',
    problem: 'Field teams need to log project hours away from a reliable connection, and managers need to review submissions.',
    solution: 'Built offline weekly drafts in Flutter and synced entries through ORDS. PL/SQL validates and audits entries for the APEX approval workflow.',
    stack: ['Flutter', 'Dart', 'Oracle APEX', 'PL/SQL', 'ORDS'],
    architecture: 'Flutter → ORDS → Oracle Database → Oracle APEX', metrics: [], links: {}, media: { glyph: 'clock', cover: null },
    pending: ['Approved screenshot or recording, measured impact, and public demo, store, or repository links if shareable'],
  },
  {
    slug: 'traffic', name: 'Traffic Signal Optimization using Deep Reinforcement Learning', platform: 'other',
    pitch: 'A Deep Q-Network adapts traffic-light phases in a SUMO simulation.',
    role: 'Reinforcement learning and simulation',
    problem: 'Traffic conditions change over time. The project tests adaptive signal phases in a simulator.',
    solution: 'Implemented a Deep Q-Network and connected it to SUMO with TraCI.',
    stack: ['Python', 'PyTorch', 'SUMO', 'TraCI', 'NumPy', 'Matplotlib'],
    metrics: ['One published simulation scenario recorded a 2.33-second average wait and 6,950 vehicle arrivals.'],
    links: { github: `${github}/Dynamic-Traffic-Light-Control`, results: `${github}/Dynamic-Traffic-Light-Control/blob/HEAD/evaluation_results/evaluation_results.json` },
    media: { glyph: 'signal', cover: null }, pending: ['Fixed-timing baseline and percentage improvement, screenshot, and live demo if available'],
  },
  {
    slug: 'university', name: 'University Management System', platform: 'other',
    pitch: 'Student and faculty records, course assignments, and a role-based admin dashboard.',
    role: 'Full-stack development', problem: 'Administrators need one place to manage records and assign courses while limiting access by role.',
    solution: 'Built a dashboard for students, faculty, and course assignments with role-based access controls.',
    stack: ['Python', 'Flask', 'MySQL', 'HTML', 'CSS'], metrics: [], links: {}, media: { glyph: 'records', cover: null },
    pending: ['Dashboard screenshot, measurable outcome, repository, and live URL'],
  },
  {
    slug: 'campus', name: 'Campus Lost & Found', platform: 'web',
    pitch: 'A campus portal for reporting, finding, and verifying claims on lost items.',
    role: 'Full-stack development', problem: 'People need a way to find lost items and verify ownership before a handover.',
    solution: 'Built searchable reports with photo attachments and proof of ownership. Moderators verify claims and close matched cases.',
    stack: ['React', 'JavaScript', 'Python', 'Flask', 'MySQL'], architecture: 'React → Flask → MySQL', metrics: [],
    links: { github: `${github}/campus-lost-and-found` }, media: { glyph: 'search', cover: null },
    pending: ['Screenshot, measured outcome, and live demo if available'],
  },
  {
    slug: 'logspad', name: 'Logspad', platform: 'mobile',
    pitch: 'A Flutter organizer for notes, tasks, reminders, and reading and watch lists.',
    role: 'Flutter application development', problem: 'Tasks, notes, and media progress are easy to lose track of when spread across different tools.',
    solution: 'Built a shared home screen for tasks, reminders, and media progress. The first phase uses local mock data and supports offline reminder notifications.',
    stack: ['Flutter', 'Dart', 'Riverpod', 'GoRouter'], metrics: [], links: { github: `${github}/Logspad` },
    media: { glyph: 'notes', cover: { src: 'logspad-design.webp', alt: 'Logspad home design showing tasks, reminders, and reading and watch lists', width: 487, height: 1642, caption: 'Published design preview' } },
    pending: ['Screenshot from the running app, measured outcome, and live or store URL if available'],
  },
  projectSlot('flutter-slot-1', 'Nalsoft Flutter app', 'mobile'),
  projectSlot('flutter-slot-2', 'Flutter app slot 02', 'mobile'),
  projectSlot('flutter-slot-3', 'Flutter app slot 03', 'mobile'),
  projectSlot('apex-slot', 'Nalsoft Oracle APEX project', 'web'),
  projectSlot('react-slot', 'Nalsoft React project', 'web'),
  projectSlot('web-slot-3', 'Web project slot 03', 'web'),
]

const experience: Experience[] = [{
  company: 'Nalsoft', role: 'Application Developer', dates: 'Present', location: 'Hyderabad, India',
  achievements: [
    'Shipped Flutter applications for enterprise teams with offline drafts and structured state management.',
    'Built Oracle APEX reporting dashboards and multi-step approval workflows backed by Oracle Database.',
    'Developed React components and integrated ORDS JSON endpoints for client-server synchronization.',
    'Wrote SQL queries, stored PL/SQL packages, and audit triggers, and implemented role-based access controls.',
  ],
  stack: ['Flutter', 'Dart', 'Oracle APEX', 'React', 'PL/SQL', 'ORDS'],
  pending: ['Nalsoft start month and year', 'Approved impact metrics', 'Earlier roles or internships, if applicable'],
}]

const skillFilters = [
  { id: "all", label: "All Domains" },
  { id: "mobile-web", label: "Mobile & Web" },
  { id: "enterprise-backend", label: "Enterprise & Backend" },
  { id: "cs-tools", label: "Core CS & Tooling" }
]

const domains: SkillDomain[] = [
  {
    domain: "Mobile & Cross-Platform",
    subtitle: "Production client applications",
    group: "mobile-web",
    icon: "fas fa-mobile-screen",
    skills: [
      { name: "Flutter", icon: "fas fa-mobile-alt", tier: "cyan" },
      { name: "Dart", icon: "fas fa-code", tier: "cyan" },
      { name: "Provider / BLoC State" },
      { name: "Offline Draft Persistence" },
      { name: "Android Studio" },
      { name: "Mobile REST Integration" }
    ]
  },
  {
    domain: "Enterprise & Low-Code",
    subtitle: "Portals, workflows & automation",
    group: "enterprise-backend",
    icon: "fas fa-database",
    skills: [
      { name: "Oracle APEX", icon: "fas fa-cubes", tier: "amber" },
      { name: "PL/SQL", icon: "fas fa-server", tier: "amber" },
      { name: "Oracle Database" },
      { name: "Stored Packages & Triggers" },
      { name: "ORDS (REST Services)" },
      { name: "Role-Based Access (RBAC)" }
    ]
  },
  {
    domain: "Frontend & Modern Web",
    subtitle: "Component & responsive UI",
    group: "mobile-web",
    icon: "fas fa-globe",
    skills: [
      { name: "React.js", icon: "fab fa-react", tier: "cyan" },
      { name: "JavaScript (ES6+)", icon: "fab fa-js" },
      { name: "HTML5 & CSS3", icon: "fab fa-html5" },
      { name: "SCSS / SASS" },
      { name: "Responsive Layouts" },
      { name: "Bootstrap" }
    ]
  },
  {
    domain: "Backend & Databases",
    subtitle: "APIs, relational & NoSQL",
    group: "enterprise-backend",
    icon: "fas fa-cloud",
    skills: [
      { name: "Python (Flask)", icon: "fab fa-python", tier: "cyan" },
      { name: "MySQL", icon: "fas fa-database" },
      { name: "Firebase Firestore", icon: "fas fa-fire" },
      { name: "RESTful API Design" },
      { name: "Schema Normalization" },
      { name: "Postman Testing" }
    ]
  },
  {
    domain: "Core Languages & DSA",
    subtitle: "Algorithms & OOP foundations",
    group: "cs-tools",
    icon: "fas fa-code",
    skills: [
      { name: "Java (OOP)", icon: "fab fa-java" },
      { name: "C++ & C", icon: "fas fa-file-code" },
      { name: "Data Structures & Algorithms" },
      { name: "Object-Oriented Design" },
      { name: "Memory Management (C/C++)" },
      { name: "Problem Solving" }
    ]
  },
  {
    domain: "Tooling & Engineering",
    subtitle: "Workflows & quality practices",
    group: "cs-tools",
    icon: "fas fa-toolbox",
    skills: [
      { name: "Git & GitHub", icon: "fab fa-git-alt" },
      { name: "VS Code" },
      { name: "Oracle SQL Developer" },
      { name: "Linux / Bash CLI" },
      { name: "Agile / Scrum" },
      { name: "Code Reviews" }
    ]
  }
]

export const content = {
  seo: {
    title: 'Saiteja Busa — Application Developer & Software Engineer',
    description: 'Portfolio of Saiteja Busa — Application Developer at Nalsoft specializing in Flutter, Oracle APEX, React, PL/SQL, and full-stack software engineering.',
    keywords: 'Saiteja Busa, Application Developer, Nalsoft, Flutter, Oracle APEX, React, PL/SQL, Python, Vasavi College of Engineering, Software Engineer',
    canonical: 'https://busasaiteja.github.io/Portfolio/', image: 'og.jpg',
    imageAlt: 'Saiteja Busa, Application Developer. From enterprise systems to pocket-sized apps.',
  },
  profile: {
    name: 'Saiteja Busa', firstName: 'Saiteja', surname: 'Busa', initials: 'SB',
    role: 'Application Developer', company: 'Nalsoft', roleLine: 'Application Developer @ Nalsoft',
    location: 'Hyderabad, India', timezone: 'Asia/Kolkata', degree: 'B.E., Vasavi College of Engineering',
    email: 'saitejabusa34@gmail.com', github, linkedin: 'https://linkedin.com/in/busa-saiteja',
    headline: ['From enterprise systems', 'to pocket-sized apps.'], specialties: ['Flutter', 'Oracle APEX', 'React', 'PL/SQL'],
    bio: 'I build enterprise systems and mobile apps at Nalsoft. On the Oracle APEX and PL/SQL side, I work on data models, approval workflows, and APIs. On the Flutter and React side, I turn those rules into screens people can use, including offline drafts for teams away from a desk. My background in machine learning and full-stack development helps me work across the whole path, from the database to the interface.',
    bioHighlights: ['enterprise', 'mobile', 'Oracle APEX', 'Flutter'],
  },
  nav: [
    { id: 'about', label: 'About' }, { id: 'experience', label: 'Work' }, { id: 'projects', label: 'Projects' },
    { id: 'skills', label: 'Toolbox' }, { id: 'contact', label: 'Contact' },
  ],
  boot: ['> connecting to oracle_apex...', '> compiling flutter widgets...', '> hello, world.'],
  hero: {
    descriptor: 'Application developer / Software engineer', scroll: 'Scroll to explore', ctaPrimary: 'View selected work', ctaSecondary: 'Get in touch', diagramA: '01 / Data layer', diagramB: '02 / Interface layer',
    mobileArtwork: ['hero-timesheets.webp', 'hero-logspad.webp'],
    coordinate: '17.39° N / 78.49° E', captions: ['schema.apex', 'client.flutter'],
    schema: ['SELECT task, hours', 'FROM timesheet_entries', 'WHERE status = :status;'],
    client: ['return MaterialApp(', '  home: const App(),', ');'],
  },
  sections: {
    about: { label: '01 / About', title: 'The short version', facts: ['Based in', 'Currently', 'Education'] },
    experience: { label: '02 / Experience', title: 'Work', current: 'Current role' },
    projects: { label: '03 / Projects', title: 'Selected Work', instruction: 'Click a device.', mobileInstruction: 'Choose a category.', desk: 'Desk view', list: 'List view', phone: 'Mobile apps', laptop: 'Web & enterprise', notebook: 'Other things I’ve built', count: 'projects', single: 'project', slots: 'slots', singleSlot: 'slot', open: 'OPEN', back: 'Back to desk', home: 'Back to device home', phoneHome: 'App library', browserHome: 'Project browser', sampleUrl: 'busasaiteja.github.io/work/', browserInstruction: 'Choose a project tab.', closeWindow: 'Close window', minimize: 'Minimize window', enlarge: 'Toggle larger window', projectList: 'Project list', role: 'My role', problem: 'Problem', solution: 'What I built', architecture: 'Architecture', metrics: 'Key metrics', live: 'Live', store: 'Store', source: 'GitHub', results: 'Evaluation results', timeZone: 'Asia/Kolkata' },
    skills: {
      label: '04 / Capabilities', title: 'Technical Matrix', caption: 'Tools and technologies grouped by engineering domain and active production usage.',
      filterLabel: 'Filter skills by engineering domain', filters: skillFilters,
      legend: { cyan: 'Primary stack', amber: 'Enterprise core' },
    },
    education: { label: '05 / Education', title: 'Where it started' },
    certifications: { label: '06 / Credentials', title: 'Certifications', achievements: 'Hackathon results' },
    contact: { label: '07 / Contact', title: 'Say hello', intro: 'Let’s build something.' },
  },
  experience, projects, domains,
  education: [
    { institution: 'Vasavi College of Engineering', degree: 'B.E. · Computer Science and Engineering', dates: '2022 – 2026', year: '2026', highlight: '9.38 / 10 CGPA · Distinction' },
    { institution: 'Trinity Junior College', degree: 'Intermediate · MPC', dates: '2020 – 2022', year: '2022', highlight: '98.7% · Mathematics, Physics, Chemistry' },
    { institution: 'Telangana State Model School', degree: 'Secondary School Certificate', dates: '2020', year: '2020', highlight: '10.0 / 10 GPA' },
  ],
  certifications: [
    { title: 'Python Programming', issuer: 'NPTEL · IIT Ropar', score: '86%', distinction: 'Elite' },
    { title: 'C Programming', issuer: 'NPTEL · IIT Kharagpur', score: '80%', distinction: 'Elite' },
    { title: 'Python Foundation', issuer: 'Infosys Springboard', score: '83%' },
    { title: 'Java Foundation', issuer: 'Infosys Springboard', score: '87%' },
  ],
  certificationPending: ['Oracle APEX or Flutter certifications, if earned'],
  achievements: [
    { title: 'Tech Saviskaar Hackathon', outcome: 'Finalist · Top 10 of 200+ teams' },
    { title: 'Tech Hacks Hackathon', outcome: 'Finalist · Top 5% of 150+ teams' },
  ],
  repos: { label: 'GitHub / Recently updated', endpoint: 'https://api.github.com/users/BusaSaiTeja/repos?sort=updated&direction=desc&per_page=6', loading: 'Loading repositories…', fallback: 'Explore public repositories on GitHub', pause: 'Pause repository marquee', play: 'Play repository marquee' },
  contact: {
    name: 'Name', namePlaceholder: 'Your name', email: 'Email', emailPlaceholder: 'you@company.com', message: 'Message', messagePlaceholder: 'Tell me about your role, project, or idea…', send: 'Send message', draft: 'Open email draft', pending: 'Sending…', success: 'Message sent. Thank you for reaching out.', error: 'Your message could not be sent. Try again or email me directly.',
    invalid: 'Enter your name, a valid email address, and a message of at least 10 characters.', draftReady: 'Email draft opened. Send it from your email app.',
    setup: 'Formspree form ID', copy: 'Copy email address', copied: 'Copied ✓', clipboardError: 'Clipboard unavailable. Open email instead.',
    subject: 'Portfolio enquiry', github: 'GitHub', linkedin: 'LinkedIn', localTime: 'Hyderabad / IST', credit: 'Designed & built by Saiteja Busa © 2026', top: 'Back to top',
  },
  ui: {
    skipPage: 'Skip to content', skipIntro: 'Skip intro', bootLabel: 'Starting portfolio', home: 'Saiteja Busa home', nav: 'Primary navigation', menu: 'Menu', mobileNav: 'Mobile navigation', close: 'Close', themeLight: 'Switch to light theme', themeDark: 'Switch to dark theme',
    development: '[FILL]',
  },
  preview: {
    titles: ['Timesheets', 'Logspad'], first: { day: 'MON 24', tag: 'WEEKLY LOG', greeting: 'My timesheet', period: 'Week of August 24', total: '32.0', unit: 'hrs', target: '40 hrs target', days: ['M', 'T', 'W', 'T', 'F'], activity: 'Entries', rows: ['API integration', 'Interface updates', 'Team review'], hours: ['8.0h', '6.5h', '2.0h'], nav: ['Overview', 'Entries', 'Profile'] },
    second: { day: 'TODAY', tag: 'PERSONAL TRACKER', greeting: 'My dashboard', period: 'Notes, tasks and media', fields: ['Tasks & reminders', 'Reading list', 'Watch list'], action: 'New note' },
  },
}

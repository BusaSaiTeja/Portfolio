export const personalInfo = {
  name: "Saiteja Busa",
  initials: "SB",
  handle: "saitejabusa",
  roleGreeting: "APPLICATION DEVELOPER · SOFTWARE ENGINEER",
  title: "Application Developer @ Nalsoft",
  company: "Nalsoft",
  location: "Hyderabad, Telangana, India",
  timezone: "Asia/Kolkata",
  email: "saitejabusa34@gmail.com",
  linkedin: "https://linkedin.com/in/busa-saiteja",
  github: "https://github.com/BusaSaiTeja",
  availability: "Open to Software Engineering Opportunities",
  typewriterRoles: [
    "Application Developer @ Nalsoft",
    "Flutter & Mobile Engineer",
    "Oracle APEX & PL/SQL Developer",
    "React & Full-Stack Web Developer"
  ],
  heroSummary:
    "Building production cross-platform mobile applications and enterprise web systems with Flutter, Oracle APEX, React, and PL/SQL—grounded in a 9.38 CGPA Computer Science foundation from Vasavi College of Engineering.",
  bio: [
    "Computer Science Engineer from Vasavi College of Engineering (9.38 CGPA) currently working as an Application Developer at Nalsoft in Hyderabad.",
    "My day-to-day engineering spans mobile clients in Flutter & Dart, enterprise data portals in Oracle APEX & PL/SQL, and modular web interfaces in React—prioritizing clean schema design, predictable state management, and reliable API contracts."
  ],
  heroStats: [
    { label: "CGPA (Vasavi CSE)", value: 9.38, isDecimal: true, color: "amber" },
    { label: "Years Industry Exp.", value: 1, suffix: "+", color: "cyan" },
    { label: "Core Production Apps", value: 3, suffix: "+", color: "slate" },
    { label: "Elite Certifications", value: 4, suffix: "+", color: "emerald" }
  ],
  aboutHighlights: [
    { icon: "fas fa-building", title: "Nalsoft", subtitle: "Application Developer" },
    { icon: "fas fa-graduation-cap", title: "9.38 / 10.0 CGPA", subtitle: "Vasavi CSE Distinction" },
    { icon: "fas fa-trophy", title: "2x Hackathon Finalist", subtitle: "Top 5% & Top 10 Finish" },
    { icon: "fas fa-award", title: "IIT NPTEL Elite", subtitle: "Python (86%) & C (80%)" }
  ],
  specOverview: {
    status: "Active · Production Engineering",
    focus: ["Cross-Platform Mobile", "Enterprise APEX Portals", "REST / ORDS Integration"],
    primaryStack: ["Flutter", "Dart", "Oracle APEX", "PL/SQL", "React.js", "Python"],
    languages: ["Dart", "PL/SQL", "JavaScript", "Python", "Java", "C / C++"]
  }
};

export const experienceData = [
  {
    role: "Application Developer",
    company: "Nalsoft",
    location: "Hyderabad, India",
    type: "Full-Time · Present",
    summary:
      "Engineering end-to-end enterprise software, cross-platform mobile clients, and automated business workflows across the full SDLC—from relational schema modeling and ORDS API contracts to UI delivery.",
    achievements: [
      {
        domain: "Mobile Engineering",
        title: "Cross-Platform Mobile Applications (Flutter & Dart)",
        detail:
          "Designed and shipped production mobile applications for enterprise client operations with smooth 60fps UI rendering, structured state management, and offline-capable draft workflows."
      },
      {
        domain: "Enterprise Web",
        title: "Enterprise Web Portals (Oracle APEX & PL/SQL)",
        detail:
          "Built multi-step business portals, dynamic reporting dashboards, and automated approval engines backed by Oracle Database."
      },
      {
        domain: "Frontend & APIs",
        title: "Full-Stack UI & ORDS Integration",
        detail:
          "Implemented modular React.js components and integrated secure Oracle REST Data Services (ORDS) JSON endpoints for client-server synchronization."
      },
      {
        domain: "Data & Security",
        title: "Database Architecture & RBAC",
        detail:
          "Authored tuned SQL queries, stored PL/SQL packages, and audit triggers alongside granular Role-Based Access Control (RBAC)."
      }
    ],
    techStack: [
      { name: "Flutter", icon: "fas fa-mobile-alt", highlight: "highlight-cyan" },
      { name: "Oracle APEX", icon: "fas fa-database", highlight: "highlight-amber" },
      { name: "React.js", icon: "fab fa-react" },
      { name: "Dart", icon: "fas fa-code" },
      { name: "PL/SQL", icon: "fas fa-table" },
      { name: "Oracle DB", icon: "fas fa-server" },
      { name: "ORDS REST APIs", icon: "fas fa-network-wired" },
      { name: "Git", icon: "fab fa-git-alt" }
    ]
  }
];

export const projectsData = [
  {
    id: "timesheets-app",
    featured: true,
    title: "Timesheets Enterprise Mobile & Web Application",
    category: "Enterprise & Mobile",
    year: "Nalsoft · Production",
    bannerIcon: "fas fa-clock-rotate-left",
    description:
      "An end-to-end enterprise timesheet logging, validation, and multi-tier approval platform pairing a responsive Flutter mobile client with an Oracle APEX & PL/SQL backend via ORDS RESTful APIs.",
    architectureFlow: [
      { label: "Flutter Client", sub: "Offline Drafts & Task Logging", icon: "fas fa-mobile-screen" },
      { label: "ORDS REST API", sub: "Authenticated JSON Layer", icon: "fas fa-network-wired" },
      { label: "Oracle APEX & PL/SQL", sub: "Approval Engine & Audit DB", icon: "fas fa-database" }
    ],
    problem:
      "Field and office teams needed a frictionless way to log daily project hours—even with intermittent connectivity—while enforcing manager approvals and database-level compliance checks.",
    solution:
      "Built a dual-surface architecture: a Flutter mobile client with local draft persistence and clean weekly entry views, synchronized over ORDS REST endpoints to PL/SQL validation packages and an Oracle APEX manager portal.",
    features: [
      { label: "Offline-First Drafts (Flutter)", desc: "Intuitive daily task logging, weekly hour rollups, and local offline draft storage before sync." },
      { label: "ORDS JSON Endpoints", desc: "Authenticated RESTful services bridging Flutter clients cleanly with Oracle Database." },
      { label: "Multi-Tier Approvals", desc: "Role-gated manager review queues with real-time status transitions." },
      { label: "PL/SQL Integrity Layer", desc: "Stored packages, validation triggers, and automated audit trail logging." }
    ],
    techTags: [
      { name: "Flutter", icon: "fas fa-mobile-alt", highlight: "highlight-cyan" },
      { name: "Oracle APEX", icon: "fas fa-database", highlight: "highlight-amber" },
      { name: "Dart", icon: "fas fa-code" },
      { name: "PL/SQL", icon: "fas fa-table" },
      { name: "ORDS REST APIs", icon: "fas fa-network-wired" },
      { name: "Oracle DB", icon: "fas fa-server" }
    ],
    primaryLink: { label: "View Role Context", href: "#experience", icon: "fas fa-briefcase" }
  },
  {
    id: "campus-lost-found",
    featured: false,
    title: "Campus Lost and Found Portal",
    category: "Full-Stack Web",
    year: "University Platform",
    bannerIcon: "fas fa-magnifying-glass-location",
    description:
      "Centralized campus utility platform enabling students and staff to report, search, match, and reclaim lost or found items with proof verification and moderation workflows.",
    problem:
      "Lost items on campus were scattered across informal chat groups with no structured search, ownership verification, or status tracking.",
    solution:
      "Engineered a Flask + MySQL web platform with category indexing, location tags, image attachments, and an admin verification flow before item handover.",
    features: [
      { label: "Categorized Search", desc: "Filter by Electronics, IDs, Wallets, Books, and campus building tags." },
      { label: "Ownership Verification", desc: "Structured claim submission requiring proof details before approval." },
      { label: "Image Previews", desc: "Fast visual matching with uploaded item photos and status badges." },
      { label: "Moderation Controls", desc: "Admin dashboard to verify claims, prevent duplicates, and close cases." }
    ],
    techTags: [
      { name: "Python", icon: "fab fa-python" },
      { name: "Flask", icon: "fas fa-flask" },
      { name: "MySQL", icon: "fas fa-database" },
      { name: "JavaScript", icon: "fab fa-js" },
      { name: "HTML5 / CSS3", icon: "fab fa-html5" },
      { name: "Bootstrap", icon: "fab fa-bootstrap" }
    ],
    primaryLink: { label: "GitHub Profile", href: "https://github.com/BusaSaiTeja", icon: "fab fa-github", external: true }
  },
  {
    id: "crime-reporting-app",
    featured: false,
    title: "Crime Reporting & Public Safety App",
    category: "Civic Safety & Mobile",
    year: "Mobile + API",
    bannerIcon: "fas fa-shield-halved",
    description:
      "Civic incident reporting mobile application enabling citizens to submit emergency reports with GPS coordinates, multimedia evidence, and optional anonymity alongside a dispatch feed.",
    problem:
      "Citizens lacked a fast mobile channel to attach exact geolocation and photo evidence while tracking case progress transparently.",
    solution:
      "Paired a cross-platform Flutter client with a Python/Flask REST backend and MySQL store to capture GPS-tagged incidents, support anonymous submissions, and track triage status.",
    features: [
      { label: "GPS Incident Tagging", desc: "Captures coordinates and incident category (emergency, theft, vandalism)." },
      { label: "Anonymous Filing", desc: "Privacy-first submission path with secure multimedia evidence upload." },
      { label: "Status Lifecycle", desc: "Live progression across Reported, Under Investigation, and Resolved." },
      { label: "Triage Dispatch Feed", desc: "Prioritized admin queue for rapid incident review and assignment." }
    ],
    techTags: [
      { name: "Flutter", icon: "fas fa-mobile-alt", highlight: "highlight-cyan" },
      { name: "Python / Flask", icon: "fab fa-python" },
      { name: "MySQL", icon: "fas fa-database" },
      { name: "Geolocation", icon: "fas fa-map-location-dot" },
      { name: "REST APIs", icon: "fas fa-network-wired" }
    ],
    primaryLink: { label: "GitHub Profile", href: "https://github.com/BusaSaiTeja", icon: "fab fa-github", external: true }
  }
];

export const skillFilterGroups = [
  { id: "all", label: "All Domains" },
  { id: "mobile-web", label: "Mobile & Web" },
  { id: "enterprise-backend", label: "Enterprise & Backend" },
  { id: "cs-tools", label: "Core CS & Tooling" }
];

export const skillsMatrixData = [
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
];

export const educationData = [
  {
    degree: "B.E. in Computer Science and Engineering",
    school: "Vasavi College of Engineering, Hyderabad (Osmania University)",
    year: "2022 – 2026",
    score: "CGPA: 9.38 / 10.00 (Distinction)",
    coursework: [
      "Data Structures & Algorithms",
      "DBMS",
      "Operating Systems",
      "Computer Networks",
      "OOP (Java/C++)",
      "Software Engineering",
      "Web Technologies"
    ]
  },
  {
    degree: "Pre-University (TSBIE · MPC)",
    school: "Trinity Junior College",
    year: "2020 – 2022",
    score: "98.7% (Mathematics, Physics, Chemistry)"
  },
  {
    degree: "Secondary School Certificate (SSC)",
    school: "Telangana State Model School",
    year: "2020",
    score: "GPA: 10.0 / 10.0"
  }
];

export const certificationsData = [
  {
    title: "Python Programming",
    issuer: "NPTEL · IIT Ropar",
    scoreBadge: "86% · Elite",
    icon: "fab fa-python",
    description: "Core Python, data structures, algorithm design, and structured problem solving."
  },
  {
    title: "C Programming",
    issuer: "NPTEL · IIT Kharagpur",
    scoreBadge: "80% · Elite",
    icon: "fas fa-code",
    description: "Pointers, dynamic memory management, low-level data structures, and algorithmic logic."
  },
  {
    title: "Python Foundation",
    issuer: "Infosys Springboard",
    scoreBadge: "83%",
    icon: "fab fa-python",
    description: "Object-oriented paradigms, standard libraries, error handling, and modular design."
  },
  {
    title: "Java Foundation",
    issuer: "Infosys Springboard",
    scoreBadge: "87%",
    icon: "fab fa-java",
    description: "Java OOP principles, encapsulation, inheritance, polymorphism, and class architecture."
  }
];

export const achievementsData = [
  {
    title: "Finalist — Tech Saviskaar Hackathon",
    rank: "Top 10 / 200+ Teams",
    icon: "fas fa-trophy",
    description:
      "Placed in the Top 10 among 200+ competing university teams for architecting and demoing a functional technology prototype."
  },
  {
    title: "Finalist — Tech Hacks Hackathon",
    rank: "Top 5% / 150+ Teams",
    icon: "fas fa-medal",
    description:
      "Ranked in the Top 5% out of 150+ teams, building and presenting a live working prototype to technical jury panels."
  }
];

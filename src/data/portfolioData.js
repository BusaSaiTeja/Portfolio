export const personalInfo = {
  name: "Saiteja Busa",
  handle: "saitejabusa",
  roleGreeting: "SOFTWARE ENGINEER • APPLICATION DEVELOPER",
  title: "Application Developer @ Nalsoft",
  company: "Nalsoft",
  location: "Hyderabad, Telangana, India",
  email: "saitejabusa34@gmail.com",
  linkedin: "https://linkedin.com/in/busa-saiteja",
  github: "https://github.com/BusaSaiTeja",
  typewriterRoles: [
    "Application Developer @ Nalsoft",
    "Flutter & Mobile App Specialist",
    "Oracle APEX & PL/SQL Developer",
    "React & Full-Stack Web Engineer",
    "Software Engineer & Problem Solver"
  ],
  bio: [
    "Computer Science Engineer at Vasavi College of Engineering (9.38 CGPA) and Application Developer at Nalsoft.",
    "I build scalable enterprise applications and cross-platform mobile solutions using Flutter, Oracle APEX, React, and PL/SQL—focused on clean architecture and high-performance code."
  ],
  heroStats: [
    { label: "CGPA (Vasavi CSE)", value: 9.38, isDecimal: true, color: "gold" },
    { label: "Industry Exp. (Nalsoft)", value: 1, suffix: "+", color: "cyan" },
    { label: "Featured Projects", value: 3, suffix: "+", color: "indigo" },
    { label: "Certifications (Elite)", value: 4, suffix: "+", color: "emerald" }
  ],
  aboutHighlights: [
    { icon: "fas fa-building", title: "Nalsoft Developer", subtitle: "Enterprise & Mobile" },
    { icon: "fas fa-graduation-cap", title: "9.38 / 10.0 CGPA", subtitle: "Vasavi CSE Distinction" },
    { icon: "fas fa-trophy", title: "2x Hackathon Finalist", subtitle: "Top 5% Competitive Rank" },
    { icon: "fas fa-certificate", title: "Elite Certifications", subtitle: "NPTEL IIT Ropar & Kharagpur" }
  ]
};

export const experienceData = [
  {
    role: "Application Developer",
    company: "Nalsoft",
    location: "Hyderabad, India",
    type: "Full-Time | Present",
    description:
      "Engineering and delivering end-to-end enterprise applications, mobile solutions, and automated business workflows. Collaborating across the software development lifecycle from requirements gathering to database schema design, UI implementation, and system integration.",
    achievements: [
      {
        title: "Cross-Platform Mobile Applications (Flutter & Dart):",
        detail: "Designed and developed high-performance mobile applications for enterprise client operations, ensuring smooth 60fps UI rendering, responsive state management, and offline data handling."
      },
      {
        title: "Enterprise Web Portals (Oracle APEX & PL/SQL):",
        detail: "Built robust business portals, dynamic data reporting dashboards, and automated approval workflows utilizing Oracle APEX and relational Oracle Database engines."
      },
      {
        title: "Full-Stack Frontend & API Integration:",
        detail: "Implemented modular user interface components with React.js and integrated secure RESTful Web Services / ORDS for seamless client-server communication."
      },
      {
        title: "Database Architecture & Security:",
        detail: "Authored optimized SQL queries, complex stored procedures, packages, and database triggers; implemented granular Role-Based Access Control (RBAC) to enforce enterprise security standards."
      },
      {
        title: "Agile Engineering & Version Control:",
        detail: "Actively contributed to sprint planning, technical documentation, code reviews, and Git repository workflows."
      }
    ],
    techStack: [
      { name: "Flutter", icon: "fas fa-mobile-alt", highlight: "highlight-flutter" },
      { name: "Oracle APEX", icon: "fas fa-database", highlight: "highlight-apex" },
      { name: "React.js", icon: "fab fa-react" },
      { name: "Dart", icon: "fas fa-code" },
      { name: "PL/SQL", icon: "fas fa-table" },
      { name: "Oracle Database", icon: "fas fa-server" },
      { name: "REST APIs", icon: "fas fa-network-wired" },
      { name: "Git", icon: "fab fa-git-alt" }
    ]
  }
];

export const projectsData = [
  {
    id: "timesheets-app",
    title: "Timesheets Enterprise Mobile & Web Application",
    category: "Enterprise & Mobile",
    bannerClass: "nalsoft-banner",
    bannerIcon: "fas fa-clock-rotate-left",
    description:
      "An end-to-end enterprise timesheet tracking, logging, and approval application engineered for our company utilizing a responsive Flutter mobile client and an Oracle APEX / PL/SQL backend integrated via secure RESTful APIs (ORDS).",
    features: [
      { label: "Mobile Time Tracking (Flutter)", desc: "Intuitive task logging, weekly hour submission, and local offline draft storage." },
      { label: "Oracle APEX & RESTful APIs (ORDS)", desc: "Secure JSON endpoints connecting mobile frontends with Oracle Database." },
      { label: "Manager Review & Approvals", desc: "Automated multi-tier approval workflows with real-time status transitions." },
      { label: "Automated PL/SQL Logic", desc: "Stored packages, audit logging, validation triggers, and compliance reporting." }
    ],
    techTags: [
      { name: "Flutter", icon: "fas fa-mobile-alt", highlight: "highlight-flutter" },
      { name: "Oracle APEX", icon: "fas fa-database", highlight: "highlight-apex" },
      { name: "Dart", icon: "fas fa-code" },
      { name: "PL/SQL", icon: "fas fa-table" },
      { name: "REST APIs (ORDS)", icon: "fas fa-network-wired" },
      { name: "Oracle DB", icon: "fas fa-server" }
    ],
    primaryLink: { label: "Experience Details", href: "#experience", icon: "fas fa-briefcase" }
  },
  {
    id: "campus-lost-found",
    title: "Campus Lost and Found Portal",
    category: "Web Application",
    bannerClass: "forum-banner",
    bannerIcon: "fas fa-magnifying-glass-location",
    description:
      "A centralized campus utility web platform that enables university students and staff to post, search, match, and reclaim lost or found items with secure proof verification, image uploads, and real-time claim status tracking.",
    features: [
      { label: "Item Listing & Categorization", desc: "Filter items by category (Electronics, IDs, Wallets, Books) and status." },
      { label: "Claim & Verification System", desc: "Secure verification workflow allowing rightful owners to submit proof of ownership." },
      { label: "Image Upload & Fast Search", desc: "Indexed search with image previews and location tags across campus buildings." },
      { label: "Admin Moderation Dashboard", desc: "Controls for verifying claims, preventing duplicates, and closing resolved cases." }
    ],
    techTags: [
      { name: "Python", icon: "fab fa-python" },
      { name: "Flask", icon: "fas fa-flask" },
      { name: "MySQL", icon: "fas fa-database" },
      { name: "HTML5/CSS3", icon: "fab fa-html5" },
      { name: "JavaScript", icon: "fab fa-js" },
      { name: "Bootstrap", icon: "fab fa-bootstrap" }
    ],
    primaryLink: { label: "View Repository", href: "https://github.com/BusaSaiTeja", icon: "fab fa-github", external: true }
  },
  {
    id: "crime-reporting-app",
    title: "Crime Reporting & Public Safety Application",
    category: "Public Safety & Mobile",
    bannerClass: "drl-banner",
    bannerIcon: "fas fa-shield-halved",
    description:
      "A secure civic safety and incident reporting system that empowers citizens to report emergencies and incidents with location coordinates, multimedia evidence, and anonymous options, paired with a dispatch tracking interface.",
    features: [
      { label: "Incident Logging & Geolocation", desc: "Instant GPS tagging and categorization (theft, emergency, vandalism)." },
      { label: "Anonymous & Secure Filing", desc: "Privacy-first report submission with photo/evidence uploads." },
      { label: "Real-Time Status Tracking", desc: "Live status indicators (Reported, Under Investigation, Resolved)." },
      { label: "Admin Triage & Dispatch Portal", desc: "Prioritized incident feeds and resolution workflow management." }
    ],
    techTags: [
      { name: "Flutter", icon: "fas fa-mobile-alt", highlight: "highlight-flutter" },
      { name: "Python / Flask", icon: "fab fa-python" },
      { name: "MySQL", icon: "fas fa-database" },
      { name: "Geolocation", icon: "fas fa-map-location-dot" },
      { name: "REST APIs", icon: "fas fa-network-wired" }
    ],
    primaryLink: { label: "View Repository", href: "https://github.com/BusaSaiTeja", icon: "fab fa-github", external: true }
  }
];

export const skillsMatrixData = [
  {
    domain: "Mobile & Cross-Platform",
    subtitle: "Production & Enterprise Apps",
    icon: "fas fa-mobile-screen",
    footerText: "Actively building client mobile solutions at Nalsoft",
    skills: [
      { name: "Flutter", icon: "fas fa-mobile-alt", prominent: true },
      { name: "Dart", icon: "fas fa-code", prominent: true },
      { name: "State Management (Provider/Bloc)" },
      { name: "Android Studio" },
      { name: "Cross-Platform UI" },
      { name: "Mobile REST Integration" }
    ]
  },
  {
    domain: "Enterprise & Low-Code",
    subtitle: "Portals, Data & Automation",
    icon: "fas fa-database",
    footerText: "Core enterprise stack utilized at Nalsoft",
    skills: [
      { name: "Oracle APEX", icon: "fas fa-cubes", prominentApex: true },
      { name: "PL/SQL", icon: "fas fa-server", prominentApex: true },
      { name: "Oracle Database" },
      { name: "Stored Packages & Triggers" },
      { name: "ORDS (REST Services)" },
      { name: "Role-Based Access (RBAC)" }
    ]
  },
  {
    domain: "Frontend & Modern Web",
    subtitle: "Responsive & Component UI",
    icon: "fas fa-globe",
    footerText: "Modern web standards & modular components",
    skills: [
      { name: "React.js", icon: "fab fa-react", prominent: true },
      { name: "JavaScript (ES6+)", icon: "fab fa-js" },
      { name: "HTML5 & CSS3", icon: "fab fa-html5" },
      { name: "SCSS / SASS" },
      { name: "Responsive Web Design" },
      { name: "Bootstrap" }
    ]
  },
  {
    domain: "Backend & Cloud Databases",
    subtitle: "APIs, Relational & NoSQL",
    icon: "fas fa-cloud",
    footerText: "Secure API development & database design",
    skills: [
      { name: "Python (Flask)", icon: "fab fa-python", prominent: true },
      { name: "Firebase Firestore", icon: "fas fa-fire" },
      { name: "MySQL", icon: "fas fa-database" },
      { name: "RESTful API Design" },
      { name: "Schema Normalization" },
      { name: "Postman Testing" }
    ]
  },
  {
    domain: "Core Languages & DSA",
    subtitle: "Algorithms & Object-Oriented Design",
    icon: "fas fa-code",
    footerText: "Rigorous CS fundamentals & algorithmic problem solving",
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
    domain: "Tools & Engineering Practices",
    subtitle: "DevOps & Collaboration",
    icon: "fas fa-toolbox",
    footerText: "Clean code and collaborative development practices",
    skills: [
      { name: "Git & GitHub", icon: "fab fa-git-alt" },
      { name: "VS Code" },
      { name: "Oracle SQL Developer" },
      { name: "Linux / Bash CLI" },
      { name: "Agile / Scrum Methods" },
      { name: "Code Reviews & Quality" }
    ]
  }
];

export const educationData = [
  {
    degree: "B.E. in Computer Science and Engineering",
    school: "Vasavi College of Engineering, Hyderabad (Affiliated to Osmania University)",
    year: "2022 - 2026",
    score: "CGPA: 9.38 / 10.00 (Distinction Rank)",
    coursework: [
      "Data Structures & Algorithms",
      "DBMS",
      "Operating Systems",
      "Computer Networks",
      "Object-Oriented Programming (Java/C++)",
      "Software Engineering",
      "Web Technologies"
    ]
  },
  {
    degree: "Pre-University (TSBIE - MPC)",
    school: "Trinity Junior College",
    year: "2020 - 2022",
    score: "Grade: 98.7% (Mathematics, Physics, Chemistry)"
  },
  {
    degree: "Secondary School Certificate (SSC)",
    school: "Telangana State Model School",
    year: "March 2020",
    score: "GPA: 10.0 / 10.0 (Perfect Score)"
  }
];

export const certificationsData = [
  {
    title: "Python Programming",
    issuer: "NPTEL (IIT Ropar)",
    scoreBadge: "Score: 86% (Elite)",
    icon: "fab fa-python",
    description: "Core Python, data structures, control flow, functions, algorithm design, and algorithmic problem solving."
  },
  {
    title: "C Programming",
    issuer: "NPTEL (IIT Kharagpur)",
    scoreBadge: "Score: 80% (Elite)",
    icon: "fas fa-code",
    description: "Pointers, memory management, dynamic structures, low-level data access, and core algorithmic logic."
  },
  {
    title: "Python Foundation",
    issuer: "Infosys Springboard",
    scoreBadge: "Score: 83%",
    icon: "fab fa-python",
    description: "Object-oriented paradigms, standard libraries, error handling, modular programming, and file operations."
  },
  {
    title: "Java Foundation",
    issuer: "Infosys Springboard",
    scoreBadge: "Score: 87%",
    icon: "fab fa-java",
    description: "Java OOP principles, class design, encapsulation, inheritance, polymorphism, and application architecture."
  }
];

export const achievementsData = [
  {
    title: "Finalist - Tech Saviskaar Hackathon",
    icon: "fas fa-trophy",
    description: "Ranked in the Top 10 teams out of 200+ participating teams across universities for architecting and presenting an innovative technology prototype."
  },
  {
    title: "Finalist - Tech Hacks Hackathon",
    icon: "fas fa-medal",
    description: "Ranked in the Top 5% among 150+ teams, successfully developing and demonstrating a functional working prototype to technical jury panels."
  }
];

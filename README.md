# Saiteja Busa — Developer Portfolio

[![React](https://img.shields.io/badge/React-18.3.1-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-5.4.10-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/)
[![CSS3](https://img.shields.io/badge/CSS3-Nebula_Luxe-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)

A modern, high-performance developer portfolio engineered with **React** and **Vite** following **Clean Architecture** principles. Features a dark glassmorphic design system ("Nebula Luxe"), custom interactive hooks, live GitHub API stream, and recruiter-focused engineering case studies.

---

## 👨‍💻 About Saiteja Busa

- **Current Role**: Application Developer at **Nalsoft** (Hyderabad, India)
- **Primary Tech Stack**: **Flutter**, **Dart**, **Oracle APEX**, **React.js**, **PL/SQL**, **Oracle Database**, **Python (Flask)**, **MySQL**
- **Education**: B.E. in Computer Science and Engineering at **Vasavi College of Engineering** (CGPA: **9.38 / 10.00**, Distinction Rank)
- **Honors**: 2x Hackathon Finalist, NPTEL Elite Python (86%) & C (80%) Certified

---

## 🏛️ Clean Architecture & Project Structure

The codebase is organized into a modular, component-driven hierarchy with a single source of truth for portfolio data:

```
Portfolio/
├── public/
│   └── favicon.ico
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.jsx          # Floating glassmorphic navbar with active scroll spy
│   │   │   ├── Footer.jsx          # Minimalist footer with copyright & social links
│   │   │   └── ScrollToTop.jsx     # Floating back-to-top button
│   │   ├── sections/
│   │   │   ├── Hero.jsx            # Hero section with typewriter, stats counter & visual card
│   │   │   ├── Experience.jsx      # Nalsoft enterprise experience timeline (STAR method)
│   │   │   ├── Projects.jsx        # 3 featured projects (Timesheets, Lost & Found, Crime App)
│   │   │   ├── Skills.jsx          # 6-Domain Technical Skills Matrix
│   │   │   ├── About.jsx           # Concise bio & Vasavi College education timeline
│   │   │   ├── GitHubRepos.jsx     # Live GitHub repository stream with fallback cache
│   │   │   ├── Certifications.jsx  # Verified NPTEL/Infosys credentials & Hackathon honors
│   │   │   └── Contact.jsx         # Direct email (click-to-copy), location & contact form
│   │   └── ui/
│   │       ├── ProjectCard.jsx     # Reusable project card with tags and action links
│   │       ├── SkillDomainCard.jsx # Domain skill card with pills and footer badge
│   │       ├── EducationCard.jsx   # Timeline card with coursework pills
│   │       ├── CertCard.jsx        # Certification and Achievement card components
│   │       └── StatCounter.jsx     # Viewport-eased animated counter component
│   ├── context/
│   │   └── ToastContext.jsx        # Global toast notification context provider
│   ├── data/
│   │   └── portfolioData.js        # Single source of truth for all content & configuration
│   ├── hooks/
│   │   ├── useTypewriter.js        # Custom hook for role rotation typewriter
│   │   ├── useScrollSpy.js         # Custom hook for active nav link highlighting
│   │   ├── useCountUp.js           # Custom hook for eased stat counter animation
│   │   └── useGitHubRepos.js       # Custom hook for fetching GitHub API with fallback
│   ├── styles/
│   │   └── index.css               # Cleaned CSS design system with CSS custom properties
│   ├── App.jsx                     # Root application component orchestrating layout & sections
│   └── main.jsx                    # Vite React root mount
├── index.html                      # HTML entry with Google Fonts & Font Awesome
├── package.json                    # Dependencies & scripts
├── vite.config.js                  # Vite build configuration
└── .gitignore                      # Standard git ignore configuration
```

---

## 🛠️ Technology Stack

| Domain | Technologies |
|---|---|
| **Frontend & Framework** | React 18, Vite 5, JavaScript (ES6+), Semantic HTML5 |
| **Styling & Aesthetics** | Vanilla CSS3, "Nebula Luxe" Dark Glassmorphism, CSS Custom Properties, Flexbox & CSS Grid |
| **Typography & Icons** | Google Fonts (*Outfit*, *Plus Jakarta Sans*, *Fira Code*), Font Awesome 6 |
| **Mobile & Enterprise** | Flutter, Dart, Oracle APEX, PL/SQL, Oracle Database, ORDS REST APIs |
| **Backend & Cloud** | Python, Flask, Firebase Firestore, MySQL, RESTful API Design |
| **Animations** | Custom CSS keyframes, AOS (Animate On Scroll), requestAnimationFrame easing |

---

## 🌟 Key Features

- **"Nebula Luxe" Aesthetic**: Deep obsidian backgrounds (`#07090e`) with electric indigo (`#6366f1`) and cyan (`#06b6d4`) radial ambient glow.
- **Single Source of Truth (`portfolioData.js`)**: All resume content, skills, projects, and credentials are configured in one central file.
- **Custom React Hooks**:
  - `useTypewriter`: Smooth dynamic role rotation.
  - `useCountUp`: IntersectionObserver-based counter animation easing to 9.38 CGPA.
  - `useScrollSpy`: Real-time navigation highlighting as the user scrolls.
  - `useGitHubRepos`: Asynchronous repository fetcher with automatic fallback cache.
- **Global Toast Notification Context**: Floating interactive toasts on email copy, resume notice, and form submission.
- **6-Domain Skills Matrix**: Replaces arbitrary percentage bars with realistic engineering domain groupings.

---

## 🚀 Getting Started

### Prerequisites

Make sure you have **Node.js** (v18 or higher) installed:

```bash
node -v
npm -v
```

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/BusaSaiTeja/Portfolio.git
   cd Portfolio
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the Vite development server:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📦 Building for Production

To create an optimized production bundle:

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

---

## 📬 Contact & Connect

- **Name**: Saiteja Busa
- **Email**: [saitejabusa34@gmail.com](mailto:saitejabusa34@gmail.com)
- **LinkedIn**: [linkedin.com/in/busa-saiteja](https://linkedin.com/in/busa-saiteja)
- **GitHub**: [github.com/BusaSaiTeja](https://github.com/BusaSaiTeja)
- **Location**: Hyderabad, Telangana, India

---

&copy; 2026 **Saiteja Busa**. Engineered with Clean Architecture & Passion.

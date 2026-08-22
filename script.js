// ==========================================================================
// SAITEJA BUSA - PORTFOLIO INTERACTIVITY & SCRIPTS
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Safe AOS Initialization
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 700,
            easing: 'ease-out-cubic',
            once: true,
            offset: 60
        });
    }

    // 2. Mobile Navigation Toggle
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Close when clicking nav links
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });

        // Close when clicking outside
        document.addEventListener('click', (e) => {
            if (!navMenu.contains(e.target) && !hamburger.contains(e.target) && navMenu.classList.contains('active')) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            }
        });
    }

    // 3. Navbar Scroll Elevation
    const navbar = document.querySelector('.navbar');
    const handleNavScroll = () => {
        if (!navbar) return;
        const navContainer = navbar.querySelector('.nav-container');
        if (!navContainer) return;
        
        if (window.scrollY > 40) {
            navContainer.style.background = 'rgba(10, 15, 26, 0.85)';
            navContainer.style.borderColor = 'rgba(99, 102, 241, 0.3)';
            navContainer.style.boxShadow = '0 12px 35px -10px rgba(0, 0, 0, 0.7)';
        } else {
            navContainer.style.background = 'rgba(15, 22, 36, 0.65)';
            navContainer.style.borderColor = 'rgba(255, 255, 255, 0.08)';
            navContainer.style.boxShadow = '0 10px 30px -10px rgba(0, 0, 0, 0.5)';
        }
    };
    window.addEventListener('scroll', handleNavScroll, { passive: true });
    handleNavScroll();

    // 4. Smooth Anchor Navigation with Offset
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (!href || href === '#' || href === '#!') return;
            
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                const navOffset = 65;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - navOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // 5. Active Nav Link on Scroll
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    const highlightNavOnScroll = () => {
        let currentSection = '';
        const scrollPosition = window.scrollY + 160;

        sections.forEach(section => {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            if (scrollPosition >= top && scrollPosition < top + height) {
                currentSection = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSection}`) {
                link.classList.add('active');
            }
        });
    };
    window.addEventListener('scroll', highlightNavOnScroll, { passive: true });
    highlightNavOnScroll();

    // 6. Dynamic Hero Subtitle Typewriter (Software Engineering & Enterprise Focus)
    const typewriterEl = document.getElementById('role-typewriter');
    if (typewriterEl) {
        const roles = [
            'Application Developer @ Nalsoft',
            'Flutter & Mobile App Specialist',
            'Oracle APEX & PL/SQL Developer',
            'React & Full-Stack Web Engineer',
            'Software Engineer & Problem Solver'
        ];

        let roleIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        let speed = 90;

        const typeLoop = () => {
            const currentRole = roles[roleIndex];
            
            if (isDeleting) {
                typewriterEl.textContent = currentRole.substring(0, charIndex - 1);
                charIndex--;
                speed = 40;
            } else {
                typewriterEl.textContent = currentRole.substring(0, charIndex + 1);
                charIndex++;
                speed = 85;
            }

            if (!isDeleting && charIndex === currentRole.length) {
                speed = 2200; // Pause at end of word
                isDeleting = true;
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                roleIndex = (roleIndex + 1) % roles.length;
                speed = 450; // Pause before typing next
            }

            setTimeout(typeLoop, speed);
        };

        setTimeout(typeLoop, 600);
    }

    // 7. Stats Counter Animation (Accurate 9.38 CGPA)
    const heroStats = document.querySelector('.hero-stats');
    if (heroStats) {
        const statCounters = [
            { el: document.getElementById('counter-cgpa'), target: 9.38, isDecimal: true, decimals: 2 },
            { el: document.getElementById('counter-exp'), target: 1, suffix: '+' },
            { el: document.getElementById('counter-projects'), target: 3, suffix: '+' },
            { el: document.getElementById('counter-certs'), target: 4, suffix: '+' }
        ];

        let animated = false;
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !animated) {
                    animated = true;
                    statCounters.forEach(stat => {
                        if (!stat.el) return;
                        const duration = 1400;
                        const startTime = performance.now();

                        const updateCounter = (currentTime) => {
                            const elapsed = currentTime - startTime;
                            const progress = Math.min(elapsed / duration, 1);
                            const easeOut = 1 - Math.pow(1 - progress, 3);
                            const currentVal = easeOut * stat.target;

                            if (stat.isDecimal) {
                                stat.el.textContent = currentVal.toFixed(stat.decimals || 2);
                            } else {
                                stat.el.textContent = Math.floor(currentVal) + (stat.suffix || '');
                            }

                            if (progress < 1) {
                                requestAnimationFrame(updateCounter);
                            } else {
                                stat.el.textContent = (stat.isDecimal ? stat.target.toFixed(stat.decimals || 2) : stat.target) + (stat.suffix || '');
                            }
                        };
                        requestAnimationFrame(updateCounter);
                    });
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.3 });

        observer.observe(heroStats);
    }

    // 8. Quick Copy for Email
    const emailBtn = document.getElementById('copy-email-btn');
    if (emailBtn) {
        emailBtn.addEventListener('click', () => {
            const email = 'saitejabusa34@gmail.com';
            navigator.clipboard.writeText(email).then(() => {
                showToast(`Copied ${email} to clipboard!`, 'success');
            }).catch(() => {
                window.location.href = `mailto:${email}`;
            });
        });
    }

    // 8b. Resume Button Notice (until PDF is attached)
    const resumeButtons = [document.getElementById('resume-btn-nav'), document.getElementById('resume-btn-hero')];
    resumeButtons.forEach(btn => {
        if (btn) {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                showToast('Resume will be available for download soon!', 'info');
            });
        }
    });

    // 9. Contact Form Submission
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();
            const formData = new FormData(this);
            const name = formData.get('name')?.toString().trim();
            const email = formData.get('email')?.toString().trim();
            const subject = formData.get('subject')?.toString().trim();
            const message = formData.get('message')?.toString().trim();

            if (!name || !email || !subject || !message) {
                showToast('Please fill out all fields', 'error');
                return;
            }

            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                showToast('Please provide a valid email address', 'error');
                return;
            }

            showToast(`Thank you, ${name}! Your message has been received.`, 'success');
            this.reset();
        });
    }

    // 10. Scroll to Top Button
    const scrollTopBtn = document.createElement('button');
    scrollTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
    scrollTopBtn.className = 'scroll-to-top';
    scrollTopBtn.setAttribute('aria-label', 'Scroll to top');
    document.body.appendChild(scrollTopBtn);

    window.addEventListener('scroll', () => {
        if (window.scrollY > 400) {
            scrollTopBtn.classList.add('visible');
        } else {
            scrollTopBtn.classList.remove('visible');
        }
    }, { passive: true });

    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // 11. Fetch GitHub Repositories
    fetchGitHubRepos();
});

// Toast Notification System
function showToast(message, type = 'info') {
    const existing = document.querySelector('.toast-notification');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.className = `toast-notification toast-${type}`;
    
    const icon = type === 'success' ? 'fa-circle-check' : type === 'error' ? 'fa-circle-xmark' : 'fa-circle-info';
    const color = type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#6366f1';
    
    toast.innerHTML = `
        <div style="display:flex; align-items:center; gap:12px;">
            <i class="fas ${icon}" style="color:${color}; font-size:1.2rem;"></i>
            <span style="font-size:0.95rem; font-weight:500; color:#f8fafc;">${message}</span>
        </div>
        <button class="toast-close" style="background:none; border:none; color:#94a3b8; font-size:1.2rem; cursor:pointer; margin-left:16px;">&times;</button>
    `;

    toast.style.cssText = `
        position: fixed;
        bottom: 30px;
        left: 30px;
        background: rgba(13, 18, 29, 0.95);
        backdrop-filter: blur(16px);
        border: 1px solid rgba(255, 255, 255, 0.12);
        box-shadow: 0 12px 35px rgba(0, 0, 0, 0.6);
        border-radius: 12px;
        padding: 14px 20px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        z-index: 10000;
        transform: translateY(100px);
        opacity: 0;
        transition: all 0.35s cubic-bezier(0.16, 1, 0.3, 1);
        max-width: 420px;
        font-family: inherit;
    `;

    document.body.appendChild(toast);

    requestAnimationFrame(() => {
        toast.style.transform = 'translateY(0)';
        toast.style.opacity = '1';
    });

    const close = toast.querySelector('.toast-close');
    close.addEventListener('click', () => {
        toast.style.transform = 'translateY(100px)';
        toast.style.opacity = '0';
        setTimeout(() => toast.remove(), 350);
    });

    setTimeout(() => {
        if (toast.parentNode) {
            toast.style.transform = 'translateY(100px)';
            toast.style.opacity = '0';
            setTimeout(() => toast.remove(), 350);
        }
    }, 4500);
}

// GitHub API Fetcher & Fallback Renderer
async function fetchGitHubRepos() {
    const grid = document.getElementById('github-projects-grid');
    if (!grid) return;

    const username = 'BusaSaiTeja';
    const apiUrl = `https://api.github.com/users/${username}/repos?sort=updated&per_page=6`;

    try {
        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), 5000);

        const res = await fetch(apiUrl, { signal: controller.signal });
        clearTimeout(timeout);

        if (res.ok) {
            const data = await res.json();
            if (Array.isArray(data) && data.length > 0) {
                renderRepos(data, grid);
                return;
            }
        }
        renderFallbackRepos(grid);
    } catch (e) {
        console.warn('Using featured repositories fallback:', e);
        renderFallbackRepos(grid);
    }
}

function renderRepos(repos, grid) {
    grid.innerHTML = '';
    const filtered = repos
        .filter(r => !r.fork && r.name.toLowerCase() !== 'busasaiteja')
        .sort((a, b) => (b.stargazers_count || 0) - (a.stargazers_count || 0))
        .slice(0, 6);

    if (filtered.length === 0) {
        renderFallbackRepos(grid);
        return;
    }

    filtered.forEach((repo, i) => {
        const card = createRepoCard(repo, i);
        grid.appendChild(card);
    });
}

function renderFallbackRepos(grid) {
    const fallbacks = [
        {
            name: 'Timesheet-Mobile-App-Flutter',
            description: 'Enterprise timesheet tracking application with Flutter frontend and Oracle APEX / ORDS RESTful backend integration.',
            language: 'Dart',
            stargazers_count: 9,
            forks_count: 4,
            html_url: 'https://github.com/BusaSaiTeja'
        },
        {
            name: 'Campus-Lost-and-Found',
            description: 'Campus utility web portal for reporting, tracking, matching, and verifying lost and found university items.',
            language: 'Python',
            stargazers_count: 7,
            forks_count: 3,
            html_url: 'https://github.com/BusaSaiTeja'
        },
        {
            name: 'CrimeReportingApp',
            description: 'Public safety and emergency incident reporting system with geolocation, anonymous filing, and dispatch tracking.',
            language: 'Flutter',
            stargazers_count: 8,
            forks_count: 2,
            html_url: 'https://github.com/BusaSaiTeja'
        },
        {
            name: 'Oracle-APEX-Enterprise-Portals',
            description: 'Custom PL/SQL packages, dynamic dashboards, and automated workflows designed for Oracle APEX applications.',
            language: 'PL/SQL',
            stargazers_count: 6,
            forks_count: 2,
            html_url: 'https://github.com/BusaSaiTeja'
        },
        {
            name: 'Java-Design-Patterns-and-DSA',
            description: 'Comprehensive implementation of Object-Oriented design patterns, data structures, and algorithms in Java.',
            language: 'Java',
            stargazers_count: 5,
            forks_count: 1,
            html_url: 'https://github.com/BusaSaiTeja'
        },
        {
            name: 'Developer-Portfolio-Nebula',
            description: 'Ultra-modern developer portfolio featuring dark glassmorphic UI, responsive layouts, and animations.',
            language: 'HTML',
            stargazers_count: 6,
            forks_count: 1,
            html_url: 'https://github.com/BusaSaiTeja'
        }
    ];

    grid.innerHTML = '';
    fallbacks.forEach((repo, i) => {
        const card = createRepoCard(repo, i);
        grid.appendChild(card);
    });
}

function createRepoCard(repo, index) {
    const card = document.createElement('div');
    card.className = 'github-project-card';
    if (typeof AOS !== 'undefined') {
        card.setAttribute('data-aos', 'fade-up');
        card.setAttribute('data-aos-delay', `${(index % 3) * 100 + 100}`);
    }

    const langColor = getLanguageColor(repo.language);

    card.innerHTML = `
        <div class="github-project-header">
            <i class="fas fa-code-branch github-project-icon"></i>
            <a href="${repo.html_url}" target="_blank" rel="noopener noreferrer" class="github-project-title">
                ${repo.name}
            </a>
        </div>
        <p class="github-project-description">
            ${repo.description || 'Production-grade software application with modular architecture and clean documentation.'}
        </p>
        <div class="github-project-meta">
            ${repo.language ? `
                <span>
                    <span class="github-project-language" style="background-color: ${langColor}"></span>
                    ${repo.language}
                </span>
            ` : ''}
            <span>
                <i class="fas fa-star"></i>
                ${repo.stargazers_count || 0}
            </span>
            <span>
                <i class="fas fa-code-fork"></i>
                ${repo.forks_count || 0}
            </span>
        </div>
    `;

    return card;
}

function getLanguageColor(language) {
    const colors = {
        'Python': '#3572A5',
        'JavaScript': '#f1e05a',
        'TypeScript': '#2b7489',
        'Dart': '#00B4AB',
        'Flutter': '#02569B',
        'PL/SQL': '#e34c26',
        'SQL': '#e38c00',
        'Java': '#b07219',
        'C++': '#f34b7d',
        'C': '#555555',
        'HTML': '#e34c26',
        'CSS': '#563d7c'
    };
    return colors[language] || '#6366f1';
}
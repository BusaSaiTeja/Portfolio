import { useState, useEffect } from 'react';

const fallbackRepositories = [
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

export function useGitHubRepos(username = 'BusaSaiTeja') {
  const [repos, setRepos] = useState(fallbackRepositories);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 5000);

    fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=6`, {
      signal: controller.signal
    })
      .then((res) => {
        clearTimeout(timeout);
        if (res.ok) return res.json();
        throw new Error('GitHub API response not ok');
      })
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          const filtered = data
            .filter((r) => !r.fork && r.name.toLowerCase() !== username.toLowerCase())
            .sort((a, b) => (b.stargazers_count || 0) - (a.stargazers_count || 0))
            .slice(0, 6);

          if (filtered.length > 0) {
            setRepos(filtered);
          }
        }
      })
      .catch((err) => {
        console.warn('GitHub API fetch fallback engaged:', err);
      })
      .finally(() => {
        setLoading(false);
      });

    return () => {
      clearTimeout(timeout);
      controller.abort();
    };
  }, [username]);

  return { repos, loading };
}

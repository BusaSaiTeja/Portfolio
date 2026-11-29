import { useState, useEffect } from 'react';

const fallbackRepositories = [
  {
    name: 'Timesheet-Mobile-App-Flutter',
    description:
      'Enterprise timesheet tracking application with Flutter frontend and Oracle APEX / ORDS RESTful backend integration.',
    language: 'Dart',
    stargazers_count: 0,
    forks_count: 0,
    html_url: 'https://github.com/BusaSaiTeja',
    isFallback: true
  },
  {
    name: 'Campus-Lost-and-Found',
    description:
      'Campus utility web portal for reporting, tracking, matching, and verifying lost and found university items.',
    language: 'Python',
    stargazers_count: 0,
    forks_count: 0,
    html_url: 'https://github.com/BusaSaiTeja',
    isFallback: true
  },
  {
    name: 'CrimeReportingApp',
    description:
      'Public safety and emergency incident reporting system with geolocation, anonymous filing, and dispatch tracking.',
    language: 'Dart',
    stargazers_count: 0,
    forks_count: 0,
    html_url: 'https://github.com/BusaSaiTeja',
    isFallback: true
  },
  {
    name: 'Oracle-APEX-Enterprise-Portals',
    description:
      'Custom PL/SQL packages, dynamic dashboards, and automated workflows designed for Oracle APEX applications.',
    language: 'PL/SQL',
    stargazers_count: 0,
    forks_count: 0,
    html_url: 'https://github.com/BusaSaiTeja',
    isFallback: true
  },
  {
    name: 'Java-Design-Patterns-and-DSA',
    description:
      'Implementation of Object-Oriented design patterns, data structures, and algorithms in Java.',
    language: 'Java',
    stargazers_count: 0,
    forks_count: 0,
    html_url: 'https://github.com/BusaSaiTeja',
    isFallback: true
  },
  {
    name: 'Portfolio',
    description:
      'Developer portfolio built with React, Vite, and an obsidian engineering design system.',
    language: 'JavaScript',
    stargazers_count: 0,
    forks_count: 0,
    html_url: 'https://github.com/BusaSaiTeja/Portfolio',
    isFallback: true
  }
];

export function useGitHubRepos(username = 'BusaSaiTeja') {
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isLive, setIsLive] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 5000);

    fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=12`, {
      signal: controller.signal
    })
      .then((res) => {
        clearTimeout(timeout);
        if (res.ok) return res.json();
        throw new Error(`GitHub API responded with ${res.status}`);
      })
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          const filtered = data
            .filter((r) => !r.fork && r.name.toLowerCase() !== username.toLowerCase())
            .sort((a, b) => {
              const starDiff = (b.stargazers_count || 0) - (a.stargazers_count || 0);
              if (starDiff !== 0) return starDiff;
              return new Date(b.pushed_at || b.updated_at || 0) - new Date(a.pushed_at || a.updated_at || 0);
            })
            .slice(0, 6);

          if (filtered.length > 0) {
            setRepos(filtered);
            setIsLive(true);
            return;
          }
        }
        setRepos(fallbackRepositories);
        setIsLive(false);
      })
      .catch(() => {
        setRepos(fallbackRepositories);
        setIsLive(false);
      })
      .finally(() => {
        setLoading(false);
      });

    return () => {
      clearTimeout(timeout);
      controller.abort();
    };
  }, [username]);

  return { repos, loading, isLive };
}

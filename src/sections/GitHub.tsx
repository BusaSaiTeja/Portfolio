import { useEffect, useRef, useState } from 'react'
import { content } from '../data/content'
import { Icon } from '../ui/Primitives'

interface Repository { name: string; html_url: string }

export function GitHub() {
  const container = useRef<HTMLElement>(null)
  const [repos, setRepos] = useState<Repository[] | null>(null)
  const [paused, setPaused] = useState(false)
  const [visible, setVisible] = useState(false)
  const { profile, repos: copy } = content

  useEffect(() => {
    const controller = new AbortController()
    let started = false
    const observer = new IntersectionObserver(([entry]) => {
      setVisible(entry.isIntersecting)
      if (!entry.isIntersecting || started) return
      started = true
      fetch(copy.endpoint, { signal: controller.signal, headers: { Accept: 'application/vnd.github+json' } })
        .then(async response => {
          if (!response.ok) throw new Error(String(response.status))
          const data: Repository[] = await response.json()
          setRepos(data.filter(repo => typeof repo.name === 'string' && repo.html_url?.startsWith(`${profile.github}/`)).slice(0, 6))
        })
        .catch(() => { if (!controller.signal.aborted) setRepos([]) })
    }, { rootMargin: '220px' })
    observer.observe(container.current!)
    return () => { controller.abort(); observer.disconnect() }
  }, [copy.endpoint, profile.github])

  return <aside className="github-strip" ref={container} aria-label={copy.label}>
    <div className="github-label"><span className="eyebrow"><i />{copy.label}</span>{!!repos?.length && <button type="button" className="icon-button" aria-label={paused ? copy.play : copy.pause} onClick={() => setPaused(!paused)}><Icon name={paused ? 'play' : 'pause'} size={15} /></button>}</div>
    {!repos?.length ? <a className="repo-fallback text-link" href={profile.github} target="_blank" rel="noreferrer">{repos ? copy.fallback : copy.loading}<Icon name="upRight" size={16} /></a> : <div className="repo-viewport" data-paused={paused || !visible}>
      <div className="repo-track">
        <ul>{repos.map(repo => <li key={repo.name}><a href={repo.html_url} target="_blank" rel="noreferrer">{repo.name}<Icon name="upRight" size={14} /></a></li>)}</ul>
        <ul aria-hidden="true">{repos.map(repo => <li key={repo.name}><a href={repo.html_url} tabIndex={-1} target="_blank" rel="noreferrer">{repo.name}<Icon name="upRight" size={14} /></a></li>)}</ul>
      </div>
    </div>}
  </aside>
}

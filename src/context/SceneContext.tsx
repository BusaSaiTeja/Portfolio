import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { SCENE_BY_ID, SCENES, isSceneId, type SceneDefinition, type SceneId } from '../motion/sceneConfig'

interface SceneContextValue {
  activeId: SceneId
  activeScene: SceneDefinition
  isOverHero: boolean
  setSceneOverride: (id: SceneId | null) => void
}

const SceneContext = createContext<SceneContextValue | null>(null)

function initialSceneId(): SceneId {
  const raw = window.location.hash.startsWith('#work/') ? 'projects' : window.location.hash.slice(1).split('/')[0]
  return isSceneId(raw) ? raw : 'top'
}

export function SceneProvider({ children, ready }: { children: ReactNode; ready: boolean }) {
  const [activeId, setActiveId] = useState<SceneId>(initialSceneId)
  const overrideRef = useRef<SceneId | null>(null)
  const activeRef = useRef<SceneId>(activeId)
  activeRef.current = activeId

  const syncHash = useCallback((id: SceneId) => {
    if (window.location.hash.startsWith('#work/')) return
    if (id === 'top' && !window.location.hash) return
    const nextHash = id === 'top' ? '#top' : `#${id}`
    if (window.location.hash !== nextHash) {
      history.replaceState(history.state, '', nextHash)
    }
  }, [])

  const setSceneOverride = useCallback((id: SceneId | null) => {
    overrideRef.current = id
    if (id) {
      setActiveId(id)
      syncHash(id)
    }
  }, [syncHash])

  useEffect(() => {
    if (!ready) return
    let raf = 0

    const measure = () => {
      raf = 0
      const vh = window.innerHeight
      const total = document.documentElement.scrollHeight - vh
      const progress = total > 0 ? Math.min(1, Math.max(0, window.scrollY / total)) : 0
      document.documentElement.style.setProperty('--scroll-progress', String(progress))

      if (overrideRef.current) return

      let bestId: SceneId = activeRef.current
      let bestOverlap = -1
      let bestCenterDist = Infinity
      const midY = vh * 0.5

      for (const scene of SCENES) {
        const el = document.getElementById(scene.id)
        if (!el) continue
        const rect = el.getBoundingClientRect()
        const overlap = Math.max(0, Math.min(rect.bottom, vh) - Math.max(rect.top, 0))
        const centerDist = Math.abs((rect.top + rect.bottom) * 0.5 - midY)
        if (overlap > bestOverlap + 1 || (Math.abs(overlap - bestOverlap) <= 1 && centerDist < bestCenterDist)) {
          bestOverlap = overlap
          bestCenterDist = centerDist
          bestId = scene.id
        }
      }

      if (bestId !== activeRef.current) {
        activeRef.current = bestId
        setActiveId(bestId)
        syncHash(bestId)
      }
    }

    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(measure)
    }

    const resize = new ResizeObserver(schedule)
    resize.observe(document.body)
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule, { passive: true })
    measure()

    return () => {
      resize.disconnect()
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      cancelAnimationFrame(raf)
    }
  }, [ready, syncHash])

  const value = useMemo<SceneContextValue>(() => ({
    activeId,
    activeScene: SCENE_BY_ID[activeId],
    isOverHero: activeId === 'top',
    setSceneOverride,
  }), [activeId, setSceneOverride])

  return <SceneContext.Provider value={value}>{children}</SceneContext.Provider>
}

export function useScene(): SceneContextValue {
  const ctx = useContext(SceneContext)
  if (!ctx) throw new Error('useScene must be used inside SceneProvider')
  return ctx
}

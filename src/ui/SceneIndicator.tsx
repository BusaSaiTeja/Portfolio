import { INDICATOR_SCENES } from '../motion/sceneConfig'
import { useScene } from '../context/SceneContext'
import type { Jump } from './Navigation'

export function SceneIndicator({ jump }: { jump: Jump }) {
  const { activeId, isOverHero } = useScene()

  return <nav className="scene-indicator" aria-label="Scene navigation" data-hidden={isOverHero}>
    {INDICATOR_SCENES.map(scene => {
      const active = activeId === scene.id
      const display = `${scene.code} ${scene.navLabel}`
      return <button
        key={scene.id}
        type="button"
        className="scene-indicator-item"
        data-scene-target={scene.id}
        data-active={active}
        aria-label={`Jump to ${display}`}
        aria-current={active ? 'location' : undefined}
        onClick={() => jump(scene.id, true)}
      >
        <span className="scene-indicator-label">{display}</span>
        <span className="scene-indicator-pill" aria-hidden="true" />
      </button>
    })}
  </nav>
}

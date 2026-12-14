const konami = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a']

export function listenForConfetti() {
  let keys: string[] = []
  let last = 0
  let canvas: HTMLCanvasElement | null = null
  let frame = 0

  function clear() { cancelAnimationFrame(frame); canvas?.remove(); canvas = null }

  function burst() {
    clear()
    const layer = document.createElement('canvas')
    const ctx = layer.getContext('2d')
    if (!ctx) return
    canvas = layer
    layer.className = 'confetti'
    layer.setAttribute('aria-hidden', 'true')
    layer.width = window.innerWidth
    layer.height = window.innerHeight
    document.body.append(layer)
    const particles = Array.from({ length: 58 }, (_, index) => ({
      x: layer.width * .5, y: layer.height * .45, vx: (Math.random() - .5) * 940,
      vy: -120 - Math.random() * 500, angle: Math.random() * 6, color: index % 2 ? '#46d1fd' : '#f80000',
    }))
    let elapsed = 0
    let previous = performance.now()
    function render(now: number) {
      if (!ctx) return
      const delta = Math.min((now - previous) / 1000, .05)
      previous = now; elapsed += delta
      ctx.clearRect(0, 0, layer.width, layer.height)
      ctx.globalAlpha = Math.max(0, 1 - Math.max(0, elapsed - .37) / .9)
      for (const particle of particles) {
        particle.x += particle.vx * delta; particle.y += particle.vy * delta
        particle.vy += 820 * delta; particle.angle += delta * 7
        ctx.save(); ctx.translate(particle.x, particle.y); ctx.rotate(particle.angle)
        ctx.fillStyle = particle.color; ctx.fillRect(-3, -1, 6, 3); ctx.restore()
      }
      if (elapsed < 1.28) frame = requestAnimationFrame(render)
      else clear()
    }
    frame = requestAnimationFrame(render)
  }

  function detect(event: KeyboardEvent) {
    if (event.ctrlKey || event.metaKey || event.altKey || event.repeat || (event.target instanceof Element && event.target.closest('input, textarea, [contenteditable]'))) return
    const now = performance.now()
    keys = [...(now - last > 1750 ? [] : keys), event.key.length === 1 ? event.key.toLowerCase() : event.key].slice(-10)
    last = now
    if (keys.slice(-4).join('') === 'apex' || konami.every((key, i) => keys[i] === key)) { keys = []; burst() }
  }
  window.addEventListener('keydown', detect)
  return () => { window.removeEventListener('keydown', detect); clear() }
}

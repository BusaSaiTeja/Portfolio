export const motion = {
  // Strictly two easing curves across the entire scene/transition system:
  // 1) Primary curve (power3.out / [0.22, 1, 0.36, 1]) for reveals, handoffs, and soft settle.
  // 2) Secondary curve (expo.out / [0.16, 1, 0.3, 1]) for curtain wipes and nav jumps.
  ease: [0.22, 1, 0.36, 1] as const,
  gsapEase: 'power3.out' as const,
  jumpEase: 'expo.out' as const,
  curtainEase: [0.16, 1, 0.3, 1] as const,

  quick: 0.22,
  reveal: 0.7,
  stagger: 0.045,

  // Curtain & nav jumps (total curtain <= 1s: 0.45s in + 0.45s out = 0.90s)
  curtain: 0.45,
  curtainIn: 0.45,
  curtainOut: 0.45,
  shortJumpSeconds: 0.8,
  mobileJumpSeconds: 0.6,

  // Intro & hero micro-timings
  introMs: 720,
  mobileIntroMs: 550,
  introExit: 0.35,
  roleMs: 2400,
  screenMs: 6400,
  letterReveal: 0.88,
  mobileLetterReveal: 0.48,
  navReveal: 0.6,
  navItemDelay: 0.06,
  deviceFloat: 8,

  // Scene pinning & scrubbing
  heroPinVh: 0.6,
  heroZoomDistance: 0.6,
  heroZoomMax: 1.24,
  heroNameExitScale: 0.9,
  heroNameExitY: -36,
  aboutPinPerWordVh: 0.022,
  aboutPinMaxVh: 1.5,
  minPinHeight: 640,

  // Scene handoffs (desktop scrub + stagger)
  bgBlendScrub: 0.4,
  scrub: 0.4,
  handoffExitY: -40,
  handoffExitScale: 0.97,
  handoffExitOpacity: 0.25,
  handoffExitBlur: 4,
  handoffEnterY: 60,
  handoffStagger: 0.08,
  handoffParallaxPercent: 4,
  sceneLabelHoldMs: 1200,
  sceneLabelFade: 0.35,

  // Mobile (< 768px) & reduced-motion handoffs
  mobileBreakpoint: 768,
  indicatorMinWidth: 1024,
  mobileHandoffSeconds: 0.5,
  mobileHandoffY: 24,
  reducedFadeSeconds: 0.2,

  // Desk & device dialog
  deskZoom: 0.9,
  deskEase: 'expo.out' as const,
  appExpand: 0.48,
  laptopTabCycleMs: 3500,
  hotspotPulseSeconds: 2.4,
  hotspotMaxMs: 24000,
  deskDemoMs: 3000,

  // Smooth scrolling & soft snapping
  scrollLerp: 0.12,
  jumpSeconds: 0.8,
  snapIdleMs: 140,
  snapThresholdVh: 0.12,
  snapMaxHeightVh: 1.5,
  snapDuration: 0.5,
  resizeDebounceMs: 150,

  sceneQuery: '(min-width: 768px) and (prefers-reduced-motion: no-preference)',
}

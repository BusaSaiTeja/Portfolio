import { createRoot } from 'react-dom/client'
import { LazyMotion, MotionConfig } from 'framer-motion'
import '@fontsource-variable/space-grotesk/wght.css'
import '@fontsource-variable/inter/wght.css'
import '@fontsource/jetbrains-mono/latin-400.css'
import './styles/base.css'
import './styles/chrome.css'
import './styles/scenes.css'
import './styles/hero.css'
import './styles/art.css'
import { Portfolio } from './Portfolio'
import { motion } from './motion/motion'

const style = document.documentElement.style
style.setProperty('--quick', `${motion.quick}s`)
style.setProperty('--reveal', `${motion.reveal}s`)
style.setProperty('--stagger', `${motion.stagger}s`)
style.setProperty('--screen-cycle', `${motion.screenMs * 2}ms`)
style.setProperty('--intro-exit', `${motion.introExit}s`)
style.setProperty('--letter-reveal', `${motion.letterReveal}s`)
style.setProperty('--device-float', `${motion.deviceFloat}s`)
style.setProperty('--ease', `cubic-bezier(${motion.ease.join(',')})`)

const features = () => import('./motion/features').then(module => module.default)

createRoot(document.getElementById('root')!).render(
  <LazyMotion features={features} strict>
    <MotionConfig reducedMotion="user"><Portfolio /></MotionConfig>
  </LazyMotion>,
)

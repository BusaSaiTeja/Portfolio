import { motion } from './motion'

export type SceneId =
  | 'top'
  | 'about'
  | 'experience'
  | 'projects'
  | 'skills'
  | 'education'
  | 'certifications'
  | 'contact'

export type HandoffVariant =
  | 'none'
  | 'circle-from-phone'
  | 'vertical-wipe'
  | 'horizontal-parallax'
  | 'diagonal-wipe'
  | 'fade-scale-rise'

export interface ScenePinConfig {
  enabled: boolean
  mode?: 'hero' | 'words'
  extraVh?: number
  maxVh?: number
}

export interface SceneDefinition {
  id: SceneId
  code: string
  label: string
  navLabel: string
  navId: 'about' | 'experience' | 'projects' | 'skills' | 'contact' | null
  ariaLabel: string
  cursorLabel: string
  bgDark: string
  bgLight: string
  glowX: number
  glowY: number
  handoff: HandoffVariant
  pin: ScenePinConfig
  inIndicator: boolean
}

export const SCENES: readonly SceneDefinition[] = [
  {
    id: 'top',
    code: '00',
    label: '00 / HERO',
    navLabel: 'Hero',
    navId: null,
    ariaLabel: 'Hero introduction',
    cursorLabel: '',
    bgDark: '#090c12',
    bgLight: '#f2f3ef',
    glowX: 80,
    glowY: 48,
    handoff: 'none',
    pin: { enabled: true, mode: 'hero', extraVh: motion.heroPinVh },
    inIndicator: false,
  },
  {
    id: 'about',
    code: '01',
    label: '01 / ABOUT',
    navLabel: 'About',
    navId: 'about',
    ariaLabel: 'About Saiteja Busa',
    cursorLabel: '01 ABOUT',
    bgDark: '#0b0f18',
    bgLight: '#ebf0f1',
    glowX: 16,
    glowY: 50,
    handoff: 'circle-from-phone',
    pin: { enabled: true, mode: 'words', maxVh: motion.aboutPinMaxVh },
    inIndicator: true,
  },
  {
    id: 'experience',
    code: '02',
    label: '02 / WORK',
    navLabel: 'Work',
    navId: 'experience',
    ariaLabel: 'Work experience',
    cursorLabel: '02 WORK',
    bgDark: '#0f1420',
    bgLight: '#e4ecee',
    glowX: 50,
    glowY: 12,
    handoff: 'vertical-wipe',
    pin: { enabled: false },
    inIndicator: true,
  },
  {
    id: 'projects',
    code: '03',
    label: '03 / PROJECTS',
    navLabel: 'Projects',
    navId: 'projects',
    ariaLabel: 'Selected work and projects',
    cursorLabel: '03 PROJECTS',
    bgDark: '#090c12',
    bgLight: '#f2f3ef',
    glowX: 50,
    glowY: 90,
    handoff: 'horizontal-parallax',
    pin: { enabled: false },
    inIndicator: true,
  },
  {
    id: 'skills',
    code: '04',
    label: '04 / TOOLBOX',
    navLabel: 'Toolbox',
    navId: 'skills',
    ariaLabel: 'Technical matrix and toolbox',
    cursorLabel: '04 TOOLBOX',
    bgDark: '#0b0f18',
    bgLight: '#ebf0f1',
    glowX: 85,
    glowY: 14,
    handoff: 'diagonal-wipe',
    pin: { enabled: false },
    inIndicator: true,
  },
  {
    id: 'education',
    code: '05',
    label: '05 / EDUCATION',
    navLabel: 'Education',
    navId: 'skills',
    ariaLabel: 'Education background',
    cursorLabel: '05 EDUCATION',
    bgDark: '#0f1420',
    bgLight: '#e4ecee',
    glowX: 20,
    glowY: 26,
    handoff: 'vertical-wipe',
    pin: { enabled: false },
    inIndicator: true,
  },
  {
    id: 'certifications',
    code: '06',
    label: '06 / CREDENTIALS',
    navLabel: 'Credentials',
    navId: 'skills',
    ariaLabel: 'Certifications and hackathons',
    cursorLabel: '06 CREDENTIALS',
    bgDark: '#0b0f18',
    bgLight: '#ebf0f1',
    glowX: 78,
    glowY: 74,
    handoff: 'horizontal-parallax',
    pin: { enabled: false },
    inIndicator: true,
  },
  {
    id: 'contact',
    code: '07',
    label: '07 / CONTACT',
    navLabel: 'Contact',
    navId: 'contact',
    ariaLabel: 'Contact and links',
    cursorLabel: '07 CONTACT',
    bgDark: '#090c12',
    bgLight: '#f2f3ef',
    glowX: 50,
    glowY: 46,
    handoff: 'fade-scale-rise',
    pin: { enabled: false },
    inIndicator: true,
  },
] as const

export const SCENE_BY_ID: Record<SceneId, SceneDefinition> = Object.fromEntries(
  SCENES.map(scene => [scene.id, scene]),
) as Record<SceneId, SceneDefinition>

export const INDICATOR_SCENES = SCENES.filter(scene => scene.inIndicator)

export function isSceneId(value: string): value is SceneId {
  return value in SCENE_BY_ID
}

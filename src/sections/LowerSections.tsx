import type { Jump } from '../ui/Navigation'
import { About } from './About'
import { Experience } from './Experience'
import { Projects } from './Projects'
import { GitHub } from './GitHub'
import { Skills } from './Skills'
import { Education } from './Education'
import { Certifications } from './Certifications'
import { Contact } from './Contact'
import '../styles/sections.css'

export default function LowerSections({ jump }: { jump: Jump }) {
  return <>
    <About /><Experience /><Projects /><GitHub /><Skills /><Education /><Certifications /><Contact jump={jump} />
  </>
}

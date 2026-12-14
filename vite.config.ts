import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { content } from './src/data/content'

const { seo, profile } = content
const escapeHtml = (value: string) => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;')
const meta = (attribute: 'name' | 'property', key: string, value: string) =>
  `<meta ${attribute}="${key}" content="${escapeHtml(value)}">`
const image = new URL(seo.image, seo.canonical).href

export default defineConfig({
  base: '/Portfolio/',
  plugins: [react(), {
    name: 'portfolio-metadata',
    transformIndexHtml(html) {
      const person = {
        '@context': 'https://schema.org', '@type': 'Person', name: profile.name, url: seo.canonical, image,
        jobTitle: profile.role, worksFor: { '@type': 'Organization', name: profile.company },
        alumniOf: { '@type': 'CollegeOrUniversity', name: content.education[0].institution },
        homeLocation: { '@type': 'Place', name: profile.location },
        sameAs: [profile.github, profile.linkedin], knowsAbout: profile.specialties,
      }
      return html.replace('<!-- portfolio metadata -->', [
        `<title>${escapeHtml(seo.title)}</title>`,
        `<link rel="canonical" href="${escapeHtml(seo.canonical)}">`,
        meta('name', 'author', profile.name), meta('name', 'description', seo.description), meta('name', 'keywords', seo.keywords),
        ...Object.entries({ type: 'website', title: seo.title, description: seo.description, url: seo.canonical, image, 'image:alt': seo.imageAlt, 'image:width': '1200', 'image:height': '630' }).map(([key, value]) => meta('property', `og:${key}`, value)),
        ...Object.entries({ card: 'summary_large_image', title: seo.title, description: seo.description, image, 'image:alt': seo.imageAlt }).map(([key, value]) => meta('name', `twitter:${key}`, value)),
        `<script type="application/ld+json">${JSON.stringify(person).replaceAll('<', '\\u003c')}</script>`,
      ].join('\n    '))
    },
  }],
  server: { port: 3000 },
})

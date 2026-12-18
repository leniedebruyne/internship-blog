// Copies the Sveltia CMS files from node_modules into public/admin/cms,
// so the admin page is served from your own site (no third-party CDN).
import fs from 'node:fs'
import path from 'node:path'

const from = path.resolve('node_modules/@sveltia/cms/dist')
const to = path.resolve('public/admin/cms')
fs.rmSync(to, { recursive: true, force: true })
fs.cpSync(from, to, { recursive: true, filter: (src) => !src.endsWith('.map') })
console.log('Sveltia CMS copied to public/admin/cms')

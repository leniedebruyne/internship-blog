// Reads every Markdown file in content/posts at build time and exposes the posts
// to the React app as `import posts from 'virtual:posts'`.
// Posts that are not published are LEFT OUT of the built website.
import fs from 'node:fs'
import path from 'node:path'
import matter from 'gray-matter'
import { marked } from 'marked'

const ID = 'virtual:posts'
const RESOLVED = '\0' + ID

export default function postsPlugin() {
  const dir = path.resolve('content/posts')
  let base = '/'
  let isDev = false

  // Images are stored as /uploads/... in the content; add the site subpath here.
  const withBase = (url) => (url && url.startsWith('/uploads/') ? base + url.slice(1) : url || null)
  const fixHtml = (html) => html.replace(/(src|href)="\/uploads\//g, `$1="${base}uploads/`)
  const isoDate = (v) => (v instanceof Date ? v.toISOString().slice(0, 10) : String(v ?? '').slice(0, 10))

  function readPosts() {
    if (!fs.existsSync(dir)) return []
    return fs
      .readdirSync(dir)
      .filter((f) => f.endsWith('.md'))
      .map((file) => {
        const { data, content } = matter(fs.readFileSync(path.join(dir, file), 'utf8'))
        return {
          slug: file.replace(/\.md$/, ''),
          title: String(data.title ?? 'Untitled'),
          week_number: Number(data.week_number) || 0,
          date: isoDate(data.date),
          description: String(data.description ?? ''),
          cover_image: withBase(data.cover_image),
          draft: data.published !== true,
          content: fixHtml(marked.parse(content, { async: false })),
        }
      })
      .filter((p) => isDev || !p.draft) // drafts only show on your own computer
      .sort((a, b) => b.date.localeCompare(a.date) || b.week_number - a.week_number)
  }

  return {
    name: 'blog-posts',
    configResolved(config) {
      base = config.base
      isDev = config.command === 'serve'
    },
    resolveId: (id) => (id === ID ? RESOLVED : null),
    load(id) {
      if (id !== RESOLVED) return null
      return `export default ${JSON.stringify(readPosts())}`
    },
    configureServer(server) {
      server.watcher.add(dir)
      const refresh = (file) => {
        if (!path.resolve(file).startsWith(dir)) return
        const mod = server.moduleGraph.getModuleById(RESOLVED)
        if (mod) server.moduleGraph.invalidateModule(mod)
        server.ws.send({ type: 'full-reload' })
      }
      server.watcher.on('change', refresh).on('add', refresh).on('unlink', refresh)
    },
  }
}

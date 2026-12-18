import { Link, Outlet } from 'react-router-dom'
import { ExternalLink } from 'lucide-react'
import { site } from '../config'

export function PublicLayout() {
  return (
    <>
      <header className="site-header">
        <div className="container site-header__inner">
          <Link to="/" className="brand">
            <span className="brand__mark" aria-hidden="true" />
            <span>{site.name}</span>
          </Link>
          <nav aria-label="Main">
            <Link to="/" className="nav-link">Blog</Link>
            <a href={site.companyUrl} className="nav-link" target="_blank" rel="noopener noreferrer">
              {site.company} <ExternalLink size={14} aria-hidden="true" />
            </a>
          </nav>
        </div>
      </header>
      <main>
        <Outlet />
      </main>
      <footer className="site-footer">
        <div className="container site-footer__inner">
          <p className="site-footer__title display">{site.title}</p>
          <p>
            Internship at <a href={site.companyUrl} target="_blank" rel="noopener noreferrer">{site.company}</a>, {site.location}
          </p>
          <p className="site-footer__small">© {new Date().getFullYear()} {site.name}</p>
        </div>
      </footer>
    </>
  )
}

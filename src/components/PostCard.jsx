import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { formatDate } from '../lib/utils'

export default function PostCard({ post }) {
  return (
    <article className="card">
      <Link to={`/post/${post.slug}`} className="card__media" tabIndex={-1} aria-hidden="true">
        {post.cover_image ? (
          <img src={post.cover_image} alt="" loading="lazy" />
        ) : (
          <span className="card__placeholder">
            <small>Week</small>
            {post.week_number}
          </span>
        )}
      </Link>
      <div className="card__body">
        <div className="meta">
          <span className="pill pill--week">Week {post.week_number}</span>
          <time className="pill" dateTime={post.date}>
            {formatDate(post.date)}
          </time>
          {post.draft && <span className="pill pill--draft">Draft, only visible here</span>}
        </div>
        <h3 className="card__title">
          <Link to={`/post/${post.slug}`}>{post.title}</Link>
        </h3>
        {post.description && <p className="card__excerpt">{post.description}</p>}
        <Link to={`/post/${post.slug}`} className="btn btn--primary btn--small card__cta">
          Read post <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </div>
    </article>
  )
}

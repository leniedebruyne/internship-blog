import PostContent from './PostContent'
import { formatDate } from '../lib/utils'

// Used by the public post page AND the admin preview, so they always match.
export default function PostArticle({ post }) {
  return (
    <article className="article">
      <header className="article__head">
        <div className="meta">
          <span className="pill pill--week">Week {post.week_number}</span>
          <time className="pill" dateTime={post.date}>
            {formatDate(post.date)}
          </time>
          {post.draft && <span className="pill pill--draft">Draft, only visible here</span>}
        </div>
        <h1 className="display article__title">{post.title || 'Untitled post'}</h1>
        {post.description && <p className="article__lead">{post.description}</p>}
      </header>
      {post.cover_image && <img className="article__cover" src={post.cover_image} alt="" />}
      <PostContent html={post.content} />
    </article>
  )
}

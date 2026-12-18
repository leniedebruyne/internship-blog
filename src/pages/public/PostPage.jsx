import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { getPostBySlug, getPosts } from '../../lib/posts'
import PostArticle from '../../components/PostArticle'

export default function PostPage() {
  const { slug } = useParams()
  const post = getPostBySlug(slug)

  useEffect(() => {
    if (post) document.title = `${post.title} | Internship Blog`
    return () => {
      document.title = 'Internship Blog | Lenie De Bruyne'
    }
  }, [post])

  if (!post) {
    return (
      <div className="container narrow state">
        <h1>Post not found</h1>
        <p>This post doesn't exist, or it hasn't been published.</p>
        <Link to="/" className="btn btn--primary">Back to all posts</Link>
      </div>
    )
  }

  const list = getPosts()
  const i = list.findIndex((p) => p.slug === post.slug)
  const newer = i > 0 ? list[i - 1] : null
  const older = i < list.length - 1 ? list[i + 1] : null

  return (
    <div className="container narrow post-page">
      <Link to="/" className="back-link">
        <ArrowLeft size={18} aria-hidden="true" /> All posts
      </Link>
      <PostArticle post={post} />
      <nav className="pager" aria-label="More posts">
        {older ? (
          <Link to={`/post/${older.slug}`} className="pager__item">
            <span className="pager__label"><ArrowLeft size={16} aria-hidden="true" /> Previous post</span>
            <span className="pager__title">{older.title}</span>
          </Link>
        ) : <span />}
        {newer ? (
          <Link to={`/post/${newer.slug}`} className="pager__item pager__item--next">
            <span className="pager__label">Next post <ArrowRight size={16} aria-hidden="true" /></span>
            <span className="pager__title">{newer.title}</span>
          </Link>
        ) : <span />}
      </nav>
    </div>
  )
}

import { useMemo, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { getPosts } from '../../lib/posts'
import { site } from '../../config'
import PostCard from '../../components/PostCard'

export default function Home() {
  const posts = getPosts()
  const [week, setWeek] = useState('all')

  const weeks = useMemo(() => [...new Set(posts.map((p) => p.week_number))].sort((a, b) => a - b), [posts])
  const visible = posts.filter((p) => week === 'all' || p.week_number === week)
  const latest = posts[0]

  return (
    <>
      <section className="hero">
        <div className="container hero__inner">
          <div className="hero__text">
            <h1 className="display hero__title">{site.heroTitle}</h1>
            <p className="hero__lead">{site.heroLead}</p>
            <button className="btn btn--primary" onClick={() => document.getElementById('blog')?.scrollIntoView({ behavior: 'smooth' })}>
              Read the blog <ArrowRight size={18} aria-hidden="true" />
            </button>
          </div>
          <div className="hero__latest">
            {latest ? (
              <>
                <p className="hero__latest-label">Latest post</p>
                <PostCard post={latest} />
              </>
            ) : (
              <div className="hero__empty">
                <p className="display">First post coming soon</p>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="section section--paper section--stack" aria-labelledby="about-title">
        <div className="container">
          <h2 id="about-title" className="display section__title">About this internship</h2>
          <div className="about-grid">
            {site.about.map((item) => (
              <div className="about-card" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="blog" className="section section--teal section--stack" aria-labelledby="blog-title">
        <div className="container">
          <h2 id="blog-title" className="display section__title">The blog</h2>

          {posts.length === 0 && (
            <div className="state state--light">
              <h3>No posts yet</h3>
              <p>The first weekly post will appear here once it's published.</p>
            </div>
          )}

          {posts.length > 0 && (
            <>
              <div className="filters" role="group" aria-label="Filter by week">
                <button className={`chip${week === 'all' ? ' is-active' : ''}`} aria-pressed={week === 'all'} onClick={() => setWeek('all')}>
                  All weeks
                </button>
                {weeks.map((w) => (
                  <button key={w} className={`chip${week === w ? ' is-active' : ''}`} aria-pressed={week === w} onClick={() => setWeek(w)}>
                    Week {w}
                  </button>
                ))}
              </div>
              <div className="grid">
                {visible.map((post) => (
                  <PostCard key={post.slug} post={post} />
                ))}
              </div>
            </>
          )}
        </div>
      </section>
    </>
  )
}

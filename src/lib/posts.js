// Posts come from the Markdown files in content/posts (see vite-plugins/posts.js).
import posts from 'virtual:posts'

export const getPosts = () => posts
export const getPostBySlug = (slug) => posts.find((p) => p.slug === slug)

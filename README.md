# Internship Blog

Hi, I'm **Lenie Debruyne**. This is the code for my internship blog. I'm doing my internship at **Wide Marketing** in Waregem, Belgium, and I use this website to document my weeks: what I work on, what I build and what I learn.

- Public site: https://leniedebruyne.github.io/internship-blog/
- Blog editor: https://leniedebruyne.github.io/internship-blog/admin/

## Why I built it this way

**No backend, on purpose.** I wanted to avoid running a real backend (a server and a database), because that is one more thing that can break. Instead I use a Git-based CMS ([Sveltia CMS](https://github.com/sveltia/sveltia-cms)). My posts are simple Markdown files that live in this repository, and I write them in a editor at `/admin/`. When I save, the editor commits the file to GitHub and a GitHub Action rebuilds and publishes the site automatically. Everything stays in one place and the hosting is free.

**Why React.** Every blog post has the same structure: a title, a week number, a date, a description, a cover image and some content. So a post is basically one component that I fill with different data. I write the content once and React builds the homepage, the week filter and every post page from it.

**Design.** The look is inspired by the branding of Wide Marketing (cream, deep teal and orange, serif headings and rounded sections), but made personal for this blog.

## Tech

- React + Vite
- Plain CSS with design tokens (`src/styles/tokens.css`)
- Sveltia CMS for writing and editing posts
- GitHub Pages for hosting, GitHub Actions for deploying

## How a post goes live

1. I write or edit a post in the editor at `/admin/` and switch **Published** on.
2. The editor saves the Markdown file in `content/posts` (and images in `public/uploads`).
3. GitHub Actions rebuilds the website. After about 1 to 2 minutes the post is live.

Posts with **Published** switched off stay out of the website.

## Run it locally

```bash
npm install
npm run dev
```

## Project structure

```
content/posts/        my posts (Markdown files)
public/uploads/       my uploaded images
public/admin/         the editor (index.html + config.yml)
src/                  the React website and its CSS
vite-plugins/         turns the Markdown posts into pages at build time
.github/workflows/    automatic deployment to GitHub Pages
```
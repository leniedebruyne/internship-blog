import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import posts from './vite-plugins/posts.js'

// IMPORTANT: this must match your GitHub repository name.
// Site URL: https://leniedebruyne.github.io/internship-blog/
export default defineConfig({
  base: '/internship-blog/',
  plugins: [react(), posts()],
})

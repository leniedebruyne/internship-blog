# Internship Blog

Personal internship blog for my internship at Wide Marketing (Waregem).
React + Vite, hosted on GitHub Pages. Posts are Markdown files in this repository, edited with **Sveltia CMS** (a Git-based CMS). There is no database and no server.

- Public site: https://leniedebruyne.github.io/internship-blog/
- Blog editor: https://leniedebruyne.github.io/internship-blog/admin/

## How it works

1. You write a post in the editor at `/admin/`.
2. When you click **Save**, the editor saves the post as a Markdown file (and any images) in your GitHub repository, directly on the `main` branch.
3. That commit starts the GitHub Action in `.github/workflows/deploy.yml`, which rebuilds the website and publishes it. This takes about 1 to 2 minutes.

The editor needs no server. You sign in with a GitHub token, so only someone with write access to your repository can change anything. Nothing secret is stored in the code.

---

## Setup guide

### 1. Put the files in your project
Unzip this project into your local `internship-blog` folder. It replaces the old files. Keep the hidden `.github` folder. Then, in a terminal inside the folder:
```bash
npm install
npm run dev
```
Open the address shown in the terminal (it ends in `/internship-blog/`). You should see the homepage.

### 2. Deploy to GitHub Pages
1. Push the project to `leniedebruyne/internship-blog` on the `main` branch. (On a free GitHub plan the repository must be **public** for Pages to work.)
2. In the repository go to **Settings > Pages**. Under **Build and deployment > Source** choose **GitHub Actions**.
3. Open the **Actions** tab. When the "Deploy to GitHub Pages" workflow is green, the site is live.

### 3. Create a GitHub token for the editor
1. On GitHub open your profile picture > **Settings > Developer settings > Personal access tokens > Fine-grained tokens > Generate new token**.
2. Name: `Blog editor`. Expiration: choose the end of your internship (maximum 1 year).
3. **Repository access:** choose **Only select repositories** and pick `internship-blog`.
4. **Permissions > Repository permissions:** set **Contents** to **Read and write**. Leave everything else as it is.
5. Click **Generate token** and copy it (you only see it once).

Keep this token private, like a password. If it ever leaks, delete it on GitHub and create a new one.

### 4. Sign in to the editor
1. Go to `https://leniedebruyne.github.io/internship-blog/admin/`.
2. Choose **Sign in with GitHub using Token**, paste your token and sign in.
3. Your browser remembers the token, so you normally sign in once per device.

### 5. Write your first post
1. Click **New Blog post**.
2. Fill in the title, week number, date, short description, optional cover image and content.
3. Switch **Published** on when you want it to appear on the website. Leave it off to keep a draft.
4. Click **Save**. After about 1 to 2 minutes, the website is updated.

The example post `week-1-my-first-week` is switched off (a draft). Edit or delete it.

---

## Weekly routine

| I want to… | Do this |
|---|---|
| Save a draft | Leave **Published** off and click Save |
| Publish | Switch **Published** on and click Save |
| Unpublish | Switch **Published** off and click Save |
| Edit a post | Open it in the editor, change it, Save |
| Delete a post | Open it, use the delete option in the editor menu, confirm |
| Add images | Use the **Cover image** field, or the image button inside the content |

Nothing changes on the website until the Action finishes. Check progress in the repository's **Actions** tab.

### Preview
- The editor shows a live preview next to the text while you write.
- To see the real design with your drafts, run `npm run dev` on your computer. Drafts show up there (marked "Draft, only visible here"), but never on the real website.
- Tip: in Chrome or Edge, the editor can also work on your local project folder (the "Work with local repository" option on the sign-in screen). Changes then go into your folder and you commit them yourself with Git.

### Formatting
The editor uses Markdown: headings, bold, italic, lists, links, quotes and images. Underline, highlight and text alignment are not part of Markdown. If you want them, switch the editor to Markdown mode and type HTML: `<u>underlined</u>`, `<mark>highlighted</mark>`, `<p style="text-align: center">centered</p>`.

---

## Where to change things

| I want to change… | File |
|---|---|
| Homepage text (title, intro, about cards) | `src/config.js` |
| Colours, radii | `src/styles/tokens.css` |
| Fields in the editor | `public/admin/config.yml` |
| Repository name or subpath | `vite.config.js` (`base`) and `public/admin/config.yml` (`repo`) |

## Folder overview
```
content/posts/              your posts (Markdown files)
public/uploads/             your uploaded images
public/admin/               the editor (index.html + config.yml)
vite-plugins/posts.js       turns the Markdown files into website pages at build time
scripts/copy-cms.mjs        copies the editor files into public/admin/cms (automatic)
src/                        the React website and its CSS
.github/workflows/          automatic deployment
```

## Important to know
- **Your content is public.** The repository is public on a free GitHub plan, so anyone who opens it can read the files in `content/posts`, including posts whose **Published** switch is off. Drafts are kept off the *website*, not out of the *repository*. Don't put anything confidential in a draft. (A private repository with Pages needs a paid GitHub plan, or the free GitHub Student Developer Pack.)
- **Publishing takes 1 to 2 minutes** because the site is rebuilt every time you save.
- **Token expiry:** when your token expires the editor says it can't save. Create a new token (step 3) and sign in again.
- **Images** are committed to the repository. Resize large photos to about 1920px wide before uploading (about 500 KB to 1 MB each) to keep the repository light.
- The site uses `#` URLs (like `/#/post/week-1-...`) because GitHub Pages can't handle normal single-page routing.

## Troubleshooting
- **Blank page after deploy:** the repository must be named exactly `internship-blog` (see `base` in `vite.config.js`).
- **Editor says it can't load the config / shows an error:** wait until the first deploy has finished, then reload `/admin/`.
- **"Not found" or permission error when saving:** the token must have **Contents: Read and write** and access to this repository.
- **Post saved but not visible:** check that **Published** is on, then check the Actions tab for a green tick (a red cross means the build failed; open it to read why).

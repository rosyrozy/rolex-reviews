# Rolex Reviews

A Jekyll site for film and TV reviews, hosted on GitHub Pages with Decap CMS for browser-based review management.

---

## Setup guide

Follow these steps in order. The whole thing takes about 20–30 minutes.

---

### Step 1 — Get a TMDB API key (free)

1. Go to [themoviedb.org](https://www.themoviedb.org) and create a free account
2. Go to **Settings → API → Create → Developer**
3. Fill in the form (use your site URL or a placeholder)
4. Copy your **API Read Access Token** (the long one)
5. Open `_config.yml` and replace `YOUR_TMDB_API_KEY` with your key

---

### Step 2 — Put the repo on GitHub

1. Create a new repo on GitHub (name it `rolex-reviews` or whatever you like)
2. Push this folder to it:
```bash
git init
git add .
git commit -m "initial commit"
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git push -u origin main
```

---

### Step 3 — Enable GitHub Pages

1. In your repo on GitHub, go to **Settings → Pages**
2. Under "Source", select **GitHub Actions**
3. GitHub will detect Jekyll automatically and build the site

Your site will be live at `https://YOUR_USERNAME.github.io/YOUR_REPO/`

---

### Step 4 — Set up Netlify (for the CMS login)

1. Go to [netlify.com](https://netlify.com) and sign up with your GitHub account (free)
2. Click **Add new site → Import an existing project → GitHub**
3. Select your repo
4. Build settings will auto-detect from `netlify.toml` — don't change anything
5. Click **Deploy site**
6. Once deployed, go to **Site configuration → Identity** and click **Enable Identity**
7. Go to **Identity → Registration** and set to **Invite only**
8. Go to **Identity → Services → Git Gateway** and click **Enable Git Gateway**
9. Go to **Identity → Invite users** and invite your own email address
10. Check your email and accept the invite — this creates your CMS login

Your CMS will be at `https://YOUR-NETLIFY-SITE.netlify.app/admin`

---

### Step 5 — Add your first real review

1. Go to your Netlify URL + `/admin`
2. Log in with the credentials from your invite email
3. Click **New Review** and fill in the fields:
   - **Film/Show title** — the name
   - **Type** — film or show
   - **Year** — release year
   - **Score** — out of 10, one decimal place
   - **Genre** — pick from the list
   - **Director** — optional
   - **TMDB ID** — go to themoviedb.org, search the film, open its page, copy the number from the URL (e.g. `themoviedb.org/movie/12345` → ID is `12345`)
   - **Short excerpt** — 2–3 sentences for the homepage card
   - **Full review** — write as much as you want, markdown supported
4. Click **Publish**

The site rebuilds automatically within ~60 seconds.

---

## Adding reviews later

Just go to your Netlify URL + `/admin` any time. Log in, click New Review, fill in the form, publish. That's it.

---

## Local development (optional)

If you want to preview changes on your machine before pushing:

```bash
gem install bundler
bundle install
bundle exec jekyll serve
```

Then open `http://localhost:4000`

---

## File structure

```
rolex-reviews/
├── _config.yml          # Site settings + TMDB key
├── _layouts/            # Page templates
├── _includes/           # Reusable HTML components
├── _reviews/            # One .md file per review (managed by CMS)
├── assets/
│   ├── css/main.css     # All styles
│   └── js/main.js       # TMDB poster loading + filtering
├── admin/
│   ├── index.html       # CMS entry point
│   └── config.yml       # CMS field definitions
├── index.html           # Homepage
└── netlify.toml         # Netlify build config
```

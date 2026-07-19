# McDavies Akwuebue — Portfolio Site

A static site: `index.html`, `style.css`, `script.js`, `vercel.json`. No build step, no dependencies.

## Deploy to Vercel for free (pick one)

### Option A — drag and drop (fastest, no account setup beyond signup)
1. Go to https://vercel.com and sign up (free "Hobby" plan) with GitHub, GitLab, or email.
2. From the dashboard click **Add New → Project**, then choose **Deploy without Git** / drag-and-drop.
3. Drag this whole folder in and click **Deploy**.
4. You'll get a free URL like `mcdavies-portfolio.vercel.app` in about 30 seconds.
5. In the project's **Settings → Domains**, you can edit the subdomain name (e.g. `mcdavies-akwuebue.vercel.app`) at no cost — that's your free Vercel domain.

### Option B — via GitHub (best if you'll keep editing it)
1. Create a new GitHub repo and push these files:
   ```bash
   git init
   git add .
   git commit -m "Portfolio site"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<repo-name>.git
   git push -u origin main
   ```
2. On https://vercel.com, click **Add New → Project**, then **Import** your GitHub repo.
3. Leave all settings as default (it's a static site — no framework, no build command needed).
4. Click **Deploy**. Every future push to `main` auto-redeploys.

### Option C — Vercel CLI (fastest if you're comfortable with a terminal)
```bash
npm install -g vercel
cd path/to/this/folder
vercel        # follow the prompts, choose defaults
vercel --prod # promote to your permanent production URL
```

## Editing content later
- Copy/text lives in `index.html`.
- Colors, spacing, and fonts live in `style.css` (`:root` block at the top holds the color/font variables).
- Nav toggle, scroll state, and the "Copy email" button live in `script.js`.
- Swap the three testimonial placeholders (`[Client Name]`, `[Role, Company]`) once you have real quotes.

## Notes
- All tool "screenshots" (n8n/Make/Zapier/Discord/Skool panels) are original CSS/SVG illustrations, not real product screenshots — so there's nothing here that isn't yours to publish.
- Fonts (Space Grotesk, IBM Plex Sans, IBM Plex Mono) load from Google Fonts via `<link>` tags in `index.html` — free, no account needed.

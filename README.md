# Everyday Home Finds

Good finds for your everyday home. Cozy, pretty & practical.

Static HTML + CSS + JS only. No backend, no build step. Created by Subhagya.

## What this site is

- Home: `index.html` — hero, featured finds, shop by room, latest blog posts
- Shop: `shop.html` — product cards loaded from `products.json`, filter by room
- Blog: `blog/` — 10 complete posts
- `about.html`, `privacy.html`, `disclosure.html`, `contact.html`
- `style.css`, `script.js`, `products.json`, `netlify.toml`, `sitemap.xml`, `robots.txt`

## How Amazon links work (important)

Do **not** hard-code Amazon links in pages. All buttons link to `/go/<slug>`, e.g. `/go/cozy-throw-blanket`.

That short link is defined in two places, and they must match:

1. `products.json` — `amazon_url` for each product
2. `netlify.toml` — `[[redirects]]` from `/go/<slug>` to that same `amazon_url`

To change a link later, change it in **both** files, commit, and redeploy. Your Pinterest pins point to your site pages (not to Amazon), so old pins keep working.

## How to replace Amazon links

1. Join Amazon Associates and get your real affiliate link for each product (use SiteStripe on Amazon).
2. Open `PRODUCTS-TO-REPLACE.md` — it lists every placeholder.
3. In `products.json`, replace `https://www.amazon.com/dp/EXAMPLE-<slug>` with your real link.
4. In `netlify.toml`, replace the same URL in the matching `[[redirects]]` block.
5. Check that the slug in `products.json` (`id`), the redirect `from`, and the button href `/go/<slug>` all match.
6. Commit and push — Netlify will redeploy automatically if connected to GitHub.

## Deploy to Netlify using GitHub

### Option A — Netlify + GitHub (recommended)

1. Push this folder to a GitHub repository (see parent agent — do not push from this build step).
2. In Netlify, click **Add new site → Import an existing project → GitHub**, pick the repository.
3. Build settings: Build command — leave empty. Publish directory — `.` (dot, this folder).
4. Click **Deploy**. Netlify will give you a URL like `everydayhomefinds.netlify.app`.
5. Update `sitemap.xml` and `robots.txt` if you use a custom domain, replacing `everydayhomefinds.netlify.app` with your domain.
6. In Netlify → Site configuration → Domain management, add a custom domain later if you want one.

### Option B — Drag and drop

1. In Netlify, drag this whole folder onto the Sites page.
2. Netlify will publish it and give you a URL. Redirects in `netlify.toml` still work.

## Pinterest

- Pinterest profile: Everyday Home Finds | Home Decor, Organization & Kitchen Finds
- Pins link to blog posts on this site (e.g. `/blog/cozy-home-finds-under-25.html`), never directly to Amazon.
- New product = add it to `products.json` + `netlify.toml`, add it to a blog post or the Shop page, then create a new pin to that post.
- Changing an Amazon link = update the two files above only. No pin changes needed.

## Local preview

Open `index.html` in a browser, or run a local server from this folder:

```bash
python3 -m http.server 8000
```

Then visit http://localhost:8000 — note `/go/` redirects only work on Netlify, not locally.

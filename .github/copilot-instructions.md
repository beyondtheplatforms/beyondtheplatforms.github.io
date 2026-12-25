# Beyond The Platforms · instructions for GitHub Copilot

This repository is a Jekyll site published with GitHub Pages at https://beyondtheplatforms.github.io.
It is Paolo Asnaghi's blog about AI agents, Copilot Studio, Microsoft Fabric and the Power Platform.
The blog is in **English only**.

## Creating a new article

When asked to create or publish an article (for example "create an article from this text"):

1. Create `_posts/YYYY-MM-DD-short-title.md`. Use today's date unless another date is given.
   The short title is lowercase, words separated by hyphens, no accents.
2. Start the file with this front matter, every field filled in:

   ```yaml
   ---
   title: "Article title"
   date: YYYY-MM-DD
   category: "Copilot Studio"
   tags: ["AI Agents", "Copilot Studio"]
   excerpt: "One or two sentences that sum up the article."
   image: "/assets/images/posts/short-title/cover.webp"
   image_alt: "What the cover image shows"
   ---
   ```

   - Do **not** add `layout: post`: it is set automatically in `_config.yml`.
   - `category`: one of Copilot Studio, AI Agents, Copilot, Power Platform, Microsoft Fabric, Power BI, Automation, AI.
     Reuse existing categories and tags before inventing new ones (look at the other files in `_posts/`).
   - `excerpt`: plain text, no Markdown, max ~200 characters.
3. Images go in `assets/images/posts/short-title/`. The cover is `cover.webp` (or .jpg).
   The layout shows the cover automatically: do **not** repeat it with an `<img>` at the top of the article.
   Other images use Markdown: `![Description](/assets/images/posts/short-title/name.webp)`.
4. Body in Markdown. Use `##` for sections and `###` for subsections; never `#` (the title is already the H1).
   Articles over 800 words with at least three `##` sections get a table of contents automatically.
5. Keep the author's text. Fix only typos and formatting unless asked to rewrite.

## YouTube videos

Never embed YouTube iframes or load thumbnails from img.youtube.com (it sends visitors' data to Google).
Use the link card instead (VS Code snippet `btp-yt`):

```html
<p><a class="yt-card" href="https://www.youtube.com/watch?v=VIDEO_ID" target="_blank" rel="noopener"><span class="yt-card__play" aria-hidden="true"></span><span class="yt-card__text"><strong>Watch the video on YouTube</strong><span>youtube.com</span></span></a></p>
```

## Old WordPress articles

`_posts/archive/` holds the articles imported from the old WordPress site. Each one has a `permalink`
equal to its old WordPress address, so existing links keep working: never change or remove it.

## Other conventions

- Social links live in `_data/social.yml`.
- Style is in `assets/css/style.css` (colours are CSS variables at the top, dark and light theme).
- The portfolio at `/portfolio/` is a separate, pre-built React page, encrypted with a password (StatiCrypt).
  `portfolio/index.html` contains only the encrypted version: never edit it by hand and never commit the unencrypted page.
- Do not add Jekyll plugins outside the GitHub Pages allow-list.
- Fonts are self-hosted in `assets/fonts/` (`assets/css/fonts.css`). Do not add Google Fonts or other external scripts, fonts or trackers: the site is cookie-free and its privacy page says so.

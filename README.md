# Personal portfolio

A simple, fast portfolio website: plain HTML, CSS and JavaScript, with no build step. It's hosted free on
GitHub Pages at **https://kattagowthami.github.io**.

## Edit the content: only `data.js`

All text, skills, projects, experience and links live in **`data.js`**. Open it, replace everything in
`[square brackets]`, and save. On the site, any text still in brackets is **highlighted in yellow**, so you can see
what's left to fill in.

- **Remove a section:** empty its list, e.g. `certifications: [],`
- **Add a project / job / skill group:** copy an existing `{ ... },` block and edit it
- **Hide a button:** set its link to `""`
- **Keep** the quotes `"..."` and the commas at the end of lines. If the page goes blank, a quote or comma is missing.

## Files

| File | What it is |
|---|---|
| `data.js` | **all the content**: the only file you need to edit |
| `index.html` | page skeleton (sections are filled in automatically) |
| `script.js` | builds the page from `data.js`, handles dark mode and nav highlighting |
| `styles.css` | colours, layout, mobile layout, light/dark themes |
| `assets/avatar.svg` | placeholder photo. Add `assets/photo.jpg` and set `photo: "assets/photo.jpg"` in `data.js` |
| `assets/resume.pdf` | *(add it)* your resume. The "Download resume" button links here |
| `assets/*.png` | *(optional)* project screenshots, referenced as `image: "assets/name.png"` |
| `.nojekyll` | tells GitHub Pages to serve the files as they are |

## Preview on your computer

Double-click `index.html`, or run a tiny local server:
```bash
cd ~/RAG_project/kattaGowthami.github.io
python3 -m http.server 8002        # then open http://localhost:8002
```
Refresh the browser after each edit.

## Publish on GitHub Pages (first time)

1. On GitHub, create a **new public repository** named exactly **`kattaGowthami.github.io`**.
   Don't add a README, license or .gitignore (this folder already has its files).
2. Push this folder:
   ```bash
   cd ~/RAG_project/kattaGowthami.github.io
   git remote add origin https://github.com/kattaGowthami/kattaGowthami.github.io.git
   git push -u origin main
   ```
3. In that repo: **Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: `main` / `(root)` → Save**.
4. After about a minute the site is live at **https://kattagowthami.github.io**.

## Update later
```bash
git add -A
git commit -m "Update portfolio"
git push
```
The live site refreshes within a minute or two.

## Tips for a strong portfolio
- Put your **best project first** (`featured: true`), with a screenshot and a live demo link.
- In descriptions, show **results**: "cut query time by 40%", "used by 20 analysts", "90% SQL accuracy".
- Only list skills you can discuss in an interview.
- Use a professional photo, or keep the neutral avatar.
- Put the site link at the top of your resume, on LinkedIn and in your GitHub profile README.

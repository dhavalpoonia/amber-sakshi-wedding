# Amber & Sakshi — Wedding Invitation

A static site (HTML, CSS, and JS with no build step) that deploys directly to GitHub Pages.

## Music
The song is stored at `assets/tera-mera-rang.mp3`. It starts when a guest taps the seal, because browsers block autoplay until the visitor interacts with the page. It loops, and guests can pause it with the pill in the bottom-right corner.

## Test locally
```bash
cd amber-sakshi-wedding
python3 -m http.server 8080
```
Then open http://localhost:8080.
To test on your phone over the same Wi‑Fi, open `http://<your-mac-ip>:8080`. You can find the IP with `ipconfig getifaddr en0`.

## Deploy to GitHub Pages
```bash
git init && git add . && git commit -m "Wedding invite"
git branch -M main
git remote add origin https://github.com/<username>/amber-sakshi-wedding.git
git push -u origin main
```
On GitHub, go to **Settings → Pages → Source: Deploy from a branch → main / (root)** and save.
The site will be live at `https://<username>.github.io/amber-sakshi-wedding/` within a minute or two.

All paths are relative, so the site works under the repository subpath without changes.

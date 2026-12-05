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

## Make your own invite from this template
You're welcome to copy this site for your own wedding.

1. **Copy the repo.** Click **Use this template → Create a new repository**, or click **Fork**. Name it after your wedding, for example `riya-arjun-wedding`.
2. **Change the details.** Open each file on GitHub, click the ✏️ pencil to edit it, then click **Commit changes**.
   - `index.html`: names, dates, event names and times, venue, and the Google Maps link. Search for `Amber`, `Sakshi`, `30.01.27`, `31.01.27`, and `Anandam`.
   - `script.js`: the countdown date (`2027-01-31T00:00:00+05:30`), the calendar events (`20270130`, `20270131`), and the share message.
   - `assets/tera-mera-rang.mp3`: replace it with your own song. Keep the same file name, or update the `<audio src=...>` line in `index.html`.
3. **Publish it.** In your repo, go to **Settings → Pages → Source: Deploy from a branch → `main` / root → Save**.
   Your invite will be live at `https://<your-username>.github.io/<repo-name>/` within about 2 minutes.
4. **Share it.** Send the link on WhatsApp or by message. On a phone, guests can also tap **🔗 Share Invitation** at the bottom of the invite.

No coding tools are needed. Everything above can be done in the GitHub website.

# D2 Raid Bingo

A bingo card generator for Destiny 2 raids and LFG runs. Pick which categories of squares show up, shuffle a card, and tap squares as they happen. It's plain HTML, CSS and JavaScript with no build step, so it runs on GitHub Pages as-is and works on phones and desktop.

## Features

- **9 categories of squares:** DPS & damage, Loadout & gear, Subclass, Mic & comms, Quotes & excuses, Profile & looks, Deaths & wipes, Movement & cheese, Run flow
- **Category toggles:** the card is drawn only from the categories you turn on
- **Card sizes:** 3×3, 4×4 or 5×5, with an optional free center square
- **Even spread:** draws round-robin across categories so big categories don't take over the card
- **No contradictions:** squares that can't both be true (like 1 vs 3 DPS phases) never land on the same card
- **Sort the card:** random, or grouped by category
- **White or dark gray** card look
- **Tap to mark,** with bingo detection on rows, columns and diagonals
- **Reroll squares** mode swaps out a single square
- **Copy card** copies the card as text, ready to paste into Discord
- **Saves your card and marks** in the browser, so a reload keeps your progress
- **Installable:** on a phone, use Share → Add to Home Screen (iPhone) or Install app (Android) to open it full screen like an app

## Run it locally

Open `index.html` in a browser. To test from your phone on the same Wi-Fi, run a quick local server from the project folder:

```bash
python3 -m http.server 8000
```

Then visit `http://<your-computer's-IP>:8000` on your phone.

## Put it on GitHub Pages

1. Create a new repository on GitHub, for example `d2-raid-bingo`.
2. Upload every file in this folder to the root of the repo, or push it:
   ```bash
   git init
   git add .
   git commit -m "D2 Raid Bingo"
   git branch -M main
   git remote add origin https://github.com/<your-username>/d2-raid-bingo.git
   git push -u origin main
   ```
3. In the repo, go to **Settings → Pages**. Under **Build and deployment**, set Source to **Deploy from a branch**, then pick `main` and `/ (root)`, and save.
4. After a minute the site is live at `https://<your-username>.github.io/d2-raid-bingo/`.

## Editing the squares

Every square is in `squares.js`. Add a line to a category's `items` list to add a square, or add a whole new category object. To mark two squares as contradicting each other, write them as `['Square text', 'group-name']` and give both the same group name.

If you rename or remove squares, a card saved in someone's browser from before the change gets replaced with a fresh one automatically.

## Files

| File | What it does |
|---|---|
| `index.html` | Page layout |
| `style.css` | Styles, including the mobile layout |
| `squares.js` | Categories and squares (edit this one) |
| `app.js` | Card generation, marking, bingo detection, saving |
| `manifest.json`, `icon*` | Home Screen icon and app info |

## License

MIT, see `LICENSE`.

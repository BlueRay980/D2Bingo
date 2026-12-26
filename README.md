# D2 Raid Bingo

A bingo card generator for Destiny 2 raids and LFG runs. Pick which categories of squares show up, shuffle a card, and tap squares as they happen. It's plain HTML, CSS and JavaScript with no build step, so it runs on GitHub Pages as-is and works on phones and desktop. https://blueray980.github.io/D2Bingo/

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

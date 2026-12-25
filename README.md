# BID WARS — Version 2

A mobile-friendly, single-player browser auction game. No account, framework, build step, or API key is required.

## Play locally
1. Extract the ZIP file.
2. Open `index.html` in a modern browser. Keep the `assets` folder beside it.

## Publish free with GitHub Pages
1. Sign in to GitHub and create a **public** repository named `bid-wars`.
2. Upload `index.html` and the complete `assets` folder to the repository root.
3. Open **Settings → Pages** in the repository.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch `main` and folder `/(root)`, then click **Save**.
6. Wait for GitHub Pages to publish. Your URL will look like `https://YOUR-USERNAME.github.io/bid-wars/`.

## Included
- Nine worlds: Dream House, Superhero, Super Animal, Supercar, Kingdom, Spaceship, Dream Island, Football Team, Zombie Survival Base.
- Starting budgets of 20, 30, 50 or 100 credits.
- Alternating opening bidder, raise/fold bidding, and payment only when an auction closes.
- Separate player and AI collections; only the winner's collection changes.
- A competitive rule-based AI rival, rarity scoring, arena feed and final showdown.
- Original generated cyberpunk arena artwork.

## Current limitations
- The AI is rule-based with a little randomness, not a cloud AI model.
- Individual collectibles use icon cards for now; the realistic generated artwork is the arena backdrop. Generating a new image for every item would need an image-generation API and may have costs or rate limits.
- Single-player only; no accounts, online multiplayer or cloud saves yet.

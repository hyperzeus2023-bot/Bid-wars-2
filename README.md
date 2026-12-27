# BID WARS — Version 3 (persistent image builds)

This version keeps the existing eight-round auction and adds an image-generation layer for **Dream House**.

## What changed
- At the start of a Dream House match, one worn starting house is generated before the first lot appears. Both sides begin from that same image.
- Bidding itself never calls the image API.
- After an auction settles, only the winner's previous house image is edited to show the won resource.
- The losing house image remains untouched.
- The next auction starts after the winner's image update attempt finishes.
- Other game modes retain their original emoji inventory cards and bidding behavior.

## Important: connect image generation
GitHub Pages is static hosting and must not contain your secret API key. The included `worker.js` is a Cloudflare Worker proxy.

### 1. Deploy the Worker
1. Create a Cloudflare account and open **Workers & Pages**.
2. Create a Worker, then paste the contents of `worker.js`.
3. In the Worker settings, add an environment variable/secret named `OPENAI_API_KEY` containing your OpenAI API key. Mark it as a secret.
4. Deploy the Worker and copy its public `workers.dev` URL.

### 2. Connect the website
1. Open `index.html`.
2. Find `const IMAGE_API_URL='PASTE_YOUR_CLOUDFLARE_WORKER_URL_HERE';`
3. Replace the placeholder with your deployed Worker URL, keeping the quotes.
4. Save and upload the updated `index.html` to the root of your GitHub Pages repository.

### 3. Publish the site
Upload `index.html`, `worker.js`, and the complete `assets` folder to your repository root. Keep `assets/arena.png` at that exact relative path. GitHub Pages serves the website; the Worker securely handles image requests.

## Costs and behavior
- Image generation and image editing use the OpenAI API and may incur usage charges. Check your API billing and image-model availability before playing.
- A starting image is generated once per Dream House match. Each won house resource triggers one edit after settlement.
- If image generation fails, the auction result and credits remain settled; the game reports the image error and continues.
- The API key is never sent to the browser.
- The two houses are separate after the first edit: each edit uses only that side's latest image as its reference.

## Existing game mechanics
The original raise/fold flow, AI bidding rules, alternating opening bidder, budgets, eight rounds, collection tracking and rarity scoring are retained.

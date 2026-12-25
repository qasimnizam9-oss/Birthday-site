# Birthday Wish

A customizable, responsive birthday surprise built with React, Vite, Tailwind CSS, Framer Motion, and canvas-confetti.

## Personalize it

Edit the `CONFIG` object near the top of [`src/App.jsx`](./src/App.jsx):

- `friendName` — the name shown throughout the page.
- `birthdayDate` — a local date/time such as `2027-01-01T00:00:00`. Once that date passes, the countdown targets the next year's birthday.
- `introLine`, `birthdayMessage`, `secretMessage`, and `envelopes` — the reveal intro and personal notes.
- `gallery` — replace the sample image URLs, alt text, dates, and captions with your own memories.
- `quiz` — update the four questions, choices, correct answer indexes (starting at 0), and playful wrong-answer messages.
- `audioSrc` — the path to your own audio file. Put it in `public/audio/` and update the value, for example `/audio/friendship-mix.mp3`. Browsers require a click before audio can play.

The **Preview / unlock** button skips the countdown for testing. After unlocking, tap the glowing flame to reveal the photo time capsule and birthday message before opening the celebration page. The light/dark switch, cake candles, memory cards, envelopes, quiz, music controls, and floating confetti button are also interactive.

## Run locally

Install Node.js 18 or newer, then run:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. Create a production build with `npm run build`; check it locally with `npm run preview`.

## Deploy to Vercel

1. Push the project to a GitHub repository.
2. In Vercel, choose **Add New → Project** and import that repository.
3. Keep the detected Vite settings: build command `npm run build`, output directory `dist`, and no framework-specific environment variables.
4. Choose **Deploy**. Subsequent pushes to the connected branch deploy automatically.

You can also deploy from the terminal with the Vercel CLI: run `npx vercel`, follow the prompts, then run `npx vercel --prod` for a production deployment.

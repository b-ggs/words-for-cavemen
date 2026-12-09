# AGENTS.md

Words for Cavemen: a pass-and-play party word game. Players describe a word using
only one-syllable words; the other team presses Bonk when they slip. Inspired by
Poetry for Neanderthals, but with its own card list and branding. Don't copy the
official card list or use the official name or artwork in the app.

## Stack

- Vue 3 (`<script setup lang="ts">`), Vite, TypeScript (strict), Tailwind CSS v4 via `@tailwindcss/vite`.
- No router, no state library, no backend. Static SPA that deploys to GitHub Pages or Vercel.
- `vite.config.ts` uses `base: './'` so one build works at `/` and at `/<repo>/`. Keep asset paths relative.

## Commands

- `npm run dev`: dev server
- `npm run build`: type-check (`vue-tsc -b`) and build to `dist/`. Run this before calling work done.
- `npm run preview`: serve `dist/`

There are no tests yet.

## Layout

- `src/data/cards.ts`: the deck, one `1-point word | 3-point word` pair per line. Card ids are line positions.
- `src/game/store.ts`: all game state and rules. A single `reactive` object, persisted to `localStorage` under `wfc:v1`.
  Screens call the exported actions; they don't change game rules themselves.
- `src/game/sound.ts`: WebAudio-synthesized effects (no audio files).
- `src/App.vue`: picks the screen from `state.phase`.
- `src/components/*Screen.vue`: one component per phase (`home`, `rules`, `setup`, `ready`, `turn`, `review`, `over`).
- `src/style.css`: Tailwind theme tokens (pastel palette, fonts, animations) and the `sticker` / `btn` utilities.

## Game rules as implemented

These follow the official rulebook closely. Check with the user before changing them.

- Two teams alternate turns; a round is one turn per team. Default 3 rounds, 90 seconds per turn.
- The Judge (from the other team) holds the device next to the Poet and taps the results.
- Points always go to the Poet's team: 1-point word +1; 3-point phrase +3 (directly or after the 1, never more
  than 3 per card); bonk −1 (even if the 1 was already earned on that card); skip −1 (only possible before
  earning anything on the card; after that, "skip" keeps the 1). After a bonk or skip the Poet draws a new card.
- When time runs out, a card whose 1-point word was already guessed scores 1; otherwise it scores nothing.
- Results stay in `turnPlays` until the review screen is confirmed, so they can be corrected first.
  Scores are always derived from `history`, never stored, and can go negative.
- Reloading during a turn sends the game to that turn's review screen.

## Conventions

- Keep UI copy plain and short. No filler, no exclamation-heavy hype, no emoji in body text or buttons.
  Caveman flavor belongs in visuals and team names, not instructions.
- The app must make sense to someone who has never played the board game: rules screen and on-screen hints
  explain each mechanic.
- Mobile first (it's passed around a room), but it must work on desktop with mouse and keyboard
  (turn shortcuts: 1, 3, S/N, B, P/Esc).
- Use the theme tokens in `style.css` (`bg-pink`, `bg-mint`, `text-ink`, `font-display`, ...) rather than ad hoc colors.
  `font-display` (Bagel Fat One) renders `0` poorly; use the body font with `font-bold` for numbers.
- Increase `STORAGE_KEY`'s version if the saved state shape changes incompatibly.

# Words for Cavemen

A party word game for two teams sharing one phone or laptop. The Poet gets a card and has to get
their team to say the word using only one-syllable words. Say a longer word and the other team
hits Bonk.

## Develop

```sh
npm install
npm run dev
```

## Deploy

`npm run build` writes a static site to `dist/`. The build uses relative asset paths, so it works
both at a domain root and under a subpath.

- **GitHub Pages:** push to `main`. `.github/workflows/deploy.yml` builds and deploys. In the repo
  settings, set Pages → Source to "GitHub Actions".
- **Vercel / Netlify:** import the repo. The Vite preset works as is (build `npm run build`,
  output `dist`).

## Cards

Cards live in `src/data/cards.ts`, one `easy word | hard word` pair per line.

## License

MIT. See [LICENSE](LICENSE).

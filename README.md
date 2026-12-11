# revised-docs

Documentation for CMU-REvised: <https://docs.cmu-revised.com>.

Markdown pages built with [VitePress](https://vitepress.dev). Obsidian `[[wikilinks]]` work: `[[file-name|text]]`.

```sh
npm ci
npm run dev     # local preview
npm run build   # static site in .vitepress/dist
```

Hosting: Cloudflare Workers (static assets, `wrangler.jsonc`): build `npm run build`, deploy `npx wrangler deploy`.

## License

Copyright 2026 eXXon48. The documentation in this repository is licensed under
the Creative Commons Attribution 4.0 International license (CC BY 4.0), see
`LICENSE`. Content pulled in from `external/` keeps the license of its own
repository.

# Website

My personal website, [dominik-kuenkele.de](https://dominik-kuenkele.de): a static page in React and
TypeScript, built with Vite and served by nginx. Its content is in `src/data.tsx`.

## Development

```sh
npm install
npm start          # development server with live reload
npm run build      # type check and build into dist/
```

Every merge to `main` builds the image as `:latest` and creates a release (`.gitlab-ci.yml`).

## License

Licensed under either of

- Apache License, Version 2.0 ([LICENSE-APACHE](LICENSE-APACHE))
- MIT license ([LICENSE-MIT](LICENSE-MIT))

at your option.

This doesn't cover the photo of me and the GitHub and LinkedIn logos in `src/images`. The fonts in
`src/styles/fonts` keep their own licenses: Junge and Ysabeau the SIL Open Font License 1.1,
Material Symbols the Apache License 2.0.

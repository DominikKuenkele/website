# Website

The personal website on `dominik-kuenkele.de`: a static React + TypeScript page built with Vite,
served by nginx (`Dockerfile`, `nginx.conf`). Its content is in `src/data.tsx`.

## Checks

CI builds the image on merge requests, which is the whole check: `npm ci && npm run build`
(`tsc` and the Vite build). There are no tests or linters.

## Automated agent runs

When you run as the GitLab agent (in CI, not in a session with the user): you run in a Node image
without docker. Run `npm ci && npm run build` for what you change.

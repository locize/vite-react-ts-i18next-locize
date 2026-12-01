# Vite + React + TypeScript + i18next + locize

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

It's the complete example of the blog post [React localization: internationalize with i18next](https://www.locize.com/blog/react-i18next?from=vite-react-ts-i18next-locize), and the code of [this video](https://youtu.be/37rcHVcQ6t0).

Stack: React 19 · Vite 8 · TypeScript · i18next 27 · react-i18next 18 · i18next-locize-backend 10 · i18next-browser-languagedetector 8 · locize (InContext editor).

## Getting started

1. Node 22 or newer, then `npm install`
2. Keep the demo project id in `.env` to try it out, or put in your own project id (`VITE_LOCIZE_PROJECTID`).
3. No API key is in the repository. To save new keys with `saveMissing`, put yours into `.env.development.local` (gitignored) as `VITE_LOCIZE_APIKEY=...`. Never put it where you build for production: Vite inlines `VITE_*` values into the bundle.
4. `npm run dev`, then open the app; append `?incontext=true` to the URL for the InContext editor.

`npm run build` loads the version `production`. The demo project publishes only `latest`: to try the production build with it, put `VITE_LOCIZE_VERSION=latest` into `.env.production.local` (gitignored).

The language switcher lists the languages of the project that are at least 90% translated (`getOptions` of `i18next-locize-backend`), so a language added in Locize shows up once it is translated.

## Keys the app no longer uses

[i18next-cli](https://www.i18next.com/cli) finds the keys your code no longer uses by comparing your code (it reads TypeScript and TSX) with your translation files. This example keeps its translations only in Locize, so there are no files to compare with. How to find unused keys in each setup: [remove unused keys](https://www.locize.com/docs/best-practices?from=vite-react-ts-i18next-locize#6-remove-unused-keys).

[![](https://cdn.prod.website-files.com/67a323e323a50df7f24f0a94/67c180c92f7a84b971fb5f7a_title.jpg)](https://www.locize.com/blog/react-i18next)

[![youtube video](https://img.youtube.com/vi/37rcHVcQ6t0/0.jpg)](https://www.youtube.com/watch?v=37rcHVcQ6t0)
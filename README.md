# Zeyu Yin — Portfolio

[Portfolio](https://zeyuartchive.com/) · [Linger](https://zeyuartchive.com/#p/linger)

The live site is plain HTML, CSS and JavaScript. Vercel serves `public/` using the settings and redirects in `vercel.json`.

## Local preview

From the repository root, run `python3 -m http.server 8000 --bind 127.0.0.1 --directory public` and open [the local portfolio](http://127.0.0.1:8000/). The project links use hash routes, so they work locally. Vercel handles the redirects from older URLs.

## Project files

- `public/stories.js` defines the Linger case study and its sequence.
- `public/stories.css` controls the layout. `public/reader.js` handles the project viewer.
- `public/categories.js` assigns work filters.
- `public/work/linger/` contains the responsive images, unboxing animations and social grid.

The earlier Next.js portfolio is preserved in [legacy/nextjs](legacy/nextjs/). Its dependencies and build scripts belong to that version only.

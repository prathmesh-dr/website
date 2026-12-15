# Digital Ready website (static version)

No backend, no build step. Upload this whole folder to any web host.

## What's here
- `index.html` - the whole site (Home, About, Programs, The Lab, Partners, News, Careers, Contact, Apply, Donate)
- `photos/` - student photos (hero, "Meet the future innovators" gallery, lab gallery)
- `logos/` - partner logos
- `logo.png`, `favicon-32.png`, `favicon-180.png`

## Hosting
- **GitHub Pages:** put these files at the root of a repo, then Settings > Pages > Deploy from branch (main, / root).
- **Netlify:** drag this folder onto app.netlify.com/drop.
- **Vercel:** import the repo, no settings needed.
- **Squarespace / other:** point the domain at whichever host you use above.

## Editing content
Everything is plain HTML in `index.html`. Search for the text you want to change and edit it.
- Pages are `<section data-view="...">` blocks (e.g. `data-view="programs"`).
- Pathways are the `<article class="pw">` blocks on the Programs page.
- To swap a photo, replace the file in `photos/` with one of the same name (4:5 portrait works best).

## Contact form
With no backend, the form opens the visitor's email app with a message to info@digitalready.org already filled in.

## Want staff to edit without touching code?
Use the Firebase version ("Digital Ready site with CMS.zip"), which adds an admin panel.

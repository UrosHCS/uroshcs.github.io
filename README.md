# Uroš Anđelić

[uroshcs.github.io](https://uroshcs.github.io/) is a static portfolio. GitHub Pages publishes the root of `master`. There is no build step.

## Edit the site

- Edit the introduction, work examples, experience and contact links in [index.html](index.html).
- Replace [uros-andjelic-cv.pdf](uros-andjelic-cv.pdf) to update both download links. Review contact details before publishing.
- Edit [styles.css](styles.css) for layout and typography. DM Sans is self-hosted under the [SIL Open Font License](fonts/OFL.txt).
- The first illustration lives in the HTML so it works without JavaScript. [scenes.js](scenes.js) adds the other scenes and controls. The SVG files in [art](art/) animate only when the image URL ends in `#animate` and the reader allows motion.

## Preview and check

Run `python3 -m http.server 4178 --bind 127.0.0.1` in this directory and open [the local site](http://127.0.0.1:4178/).

The browser checks need Chrome, Node.js 22 or later and npm. With the server running, run `npm ci` and `npm test` in another terminal. The checks cover navigation, illustrations, reduced motion, narrow screens, the page without JavaScript and the downloaded PDF.

After GitHub Pages publishes a change, run `npm test -- https://uroshcs.github.io/` from the published revision.

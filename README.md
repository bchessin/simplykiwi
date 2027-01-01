# SimplyKiwi

The website of SimplyKiwi, Bradford Chessin's app studio: <https://bchessin.github.io/simplykiwi/>

Plain HTML, CSS and a little JavaScript, hosted by GitHub Pages from `main`.

- `build.mjs`: the words and pages. Edit it, run `node build.mjs`, then commit and push. The site updates in about a minute.
- `text`: the words of Stamped's support and privacy pages, which the app links to. `build.mjs` makes the pages from them.
- `style.css`: the look. `site.js`: the scroll effects, as animations the browser ties to the scroll itself (transforms and opacity only, so Safari runs them smoothly). Both respect "Reduce Motion".
- `kiwi.json`: the logo's kiwi as curves. `build.mjs` turns it into the pictures the zoom uses, `img/kiwi.svg` and `img/kiwi-middle.svg`.
- `img`, `video`: Crossbound and Stamped captured in the simulator, Stamped with its demo library.

When Crossbound or Stamped is released, replace its "Coming soon" lines in `build.mjs` with an App Store link.

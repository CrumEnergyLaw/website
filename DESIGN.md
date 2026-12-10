# Design and maintenance

Make it easy for a prospective client to identify the practice, read about its people and work, and find the shared email or phone number. The opening section and contact section both offer direct contact links.

## File map

| File | Responsibility |
| --- | --- |
| [index.html](index.html) | Page content, section order, navigation, contact links, title, and search description |
| [src/styles.css](src/styles.css) | Global theme, base elements, section layouts, and responsive rules |
| [src/main.ts](src/main.ts) | Shows the copy-email button when the Clipboard API is available and reports the result |
| [src/assets/](src/assets/) | Local media bundled by Vite |
| [package.json](package.json) and [tsconfig.json](tsconfig.json) | Development commands, the two build dependencies, and strict TypeScript settings |

HTML is the source of truth. The complete page works with scripting disabled. Vite compiles the small TypeScript enhancement and bundles local assets. Commit the npm lockfile when changing dependencies so the next checkout can reproduce the build.

## Change the theme

Edit the documented `:root` block at the top of `src/styles.css`. Every section uses the same properties. Keep new visual settings there and reference them with `var(...)` in the relevant rule.

| To change | Edit |
| --- | --- |
| Brand color | `--accent` sets the mark, headline emphasis, contact button, and contact panel. Pair it with `--accent-hover`, `--on-accent`, and `--on-accent-muted`. |
| Page palette | `--paper`, `--surface`, `--ink`, `--muted`, and `--rule`. The two focus colors cover light and accent surfaces. |
| Typography | `--font-display` controls headings and the wordmark. `--font-body` controls prose, navigation, and buttons. The `--text-*`, `--leading-*`, and tracking properties control scale and rhythm. |
| Space and width | `--gutter` sets outer margins, `--section-pad` sets section spacing, and `--page-width` caps the layout. Column proportions and text measures sit in the same group. |
| Image crop and details | Use `--photo-ratio`, `--photo-ratio-small`, and `--photo-position` for framing. The final group controls rules, focus outlines, button corners, and the brand mark. |

For example, to switch all headings and the wordmark to Georgia, change the existing declaration to `--font-display: Georgia, serif;`. To use upright type in the hero, change `--hero-emphasis` to `normal`. Fonts resolve locally.

The media queries at the end of the file stack the section columns at 58rem, the hero at 46rem, and the profiles and navigation at 36rem. Edit the thresholds there because native media queries require literal values.

## Edit the page

- **Person.** Copy a `.profile` article inside `#people`. Edit the role, name, and bio. Give the article a unique ID and match the name link to it, such as `id="sam-reed"` and `href="#sam-reed"`. Preserve published IDs when revising a bio so shared links keep working.
- **Matter.** Copy one `li` in `.matters-list`. Give it a short title and one sentence describing the work. Once the firm supplies approved profiles and matters, update the corresponding “Illustrative” labels.
- **Contact.** Replace the email and phone in both `#firm` and `#contact`, including visible text and `mailto:` or `tel:` destinations. Keep the telephone URI in international format. The copy button reads the visible address in `#firm-email`.
- **Section.** Add a semantic `section` with a unique ID and labeled heading, then link to its ID from the main navigation. Reuse `.shell` for page width and `.band` for vertical spacing.
- **Hero image.** Replace [transmission-ridge.webp](src/assets/transmission-ridge.webp) with a compressed local image. Update the image path, intrinsic dimensions, and alt text in HTML when they change.

After editing, run `npm run build` and inspect the local production preview. At phone and desktop widths, check reading order, link targets, keyboard focus, and contrast on both light and dark surfaces.

<details>
<summary>Hero image provenance</summary>

The landscape is illustrative and was created with built-in ImageGen. Generation prompt:

> Use case: photorealistic-natural. Create a landscape-format fine art editorial photograph for a minimalist energy law practice. One sculptural steel lattice electricity transmission tower in the right third, a line of more distant smaller pylons following a ridge through overlapping rolling forested mountains, a layer of low morning fog, luminous silver-sage sky. Sophisticated muted deep pine and warm gray-green palette with atmospheric depth. Medium-format landscape photography, natural fine grain and subtle late morning light, credible power lines. Compose in a horizontal 3:2 frame with tower tops comfortably inside the frame. The photograph fills the frame edge to edge, no text, no graphics, no border.

</details>

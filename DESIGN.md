# Design and maintenance

The Firm landing page introduces managing partner Lisa Crum and gives visitors a short route to the team, services, and shared contact details. All four destinations have their own HTML document, title, and URL. Ordinary links support direct visits, bookmarking, keyboard navigation, and browser history with scripting disabled.

## Where to edit

| File | Content |
| --- | --- |
| [index.html](index.html) | Firm overview, featured partner, and introductions to the three detail pages |
| [about/index.html](about/index.html) | Firm background, team biographies, and working approach |
| [services/index.html](services/index.html) | Practice areas and an illustrative matter for each |
| [contact/index.html](contact/index.html) | Contact options and what to include in a first inquiry |
| [src/shared/](src/shared/) | One header, footer, and email/phone block reused across pages |
| [src/styles.css](src/styles.css) | All visual settings and responsive layouts |
| [src/main.ts](src/main.ts) | Optional copy-email button on Contact Us |
| [vite.config.ts](vite.config.ts) | Page list, navigation labels, and build-time HTML assembly |

Vite fills the `<!-- shared:header -->`, `<!-- shared:footer -->`, and `<!-- shared:contact -->` markers during development and production builds. The page list supplies the four build entries and marks the active link with `aria-current="page"`. The production output in `dist/` is ready to serve from a site root. Edit source files and rebuild to change it.

## Global theme

Edit `:root` at the top of the stylesheet. The component rules below use these properties on every page.

| Change | Global properties |
| --- | --- |
| Header and active link | `--masthead`, `--masthead-ink`, and `--masthead-secondary` set contrast. `--signal` sets the mark, active underline, and keyboard focus. The fin dimensions and angle shape the mark. |
| Page palette | `--paper`, `--surface`, `--ink`, `--muted`, and `--rule`. Keep `--accent`, `--accent-hover`, and `--on-accent` legible together. |
| Type | `--font-display` for headings, `--font-body` for prose and the wordmark, and `--font-utility` for navigation and role labels. The `--text-*`, leading, and tracking values control sizing and spacing. |
| Layout | `--page-width`, `--gutter`, `--section-pad`, and `--column-gap` control the page grid. The photo variables set its crop and focal point. |

For a sans-serif heading theme, set `--font-display: var(--font-body)`. To recolor the header accent, change `--signal` once. The mark and active link will follow. The final two media queries stack content at 48rem and give navigation its own row at 36rem.

## Common content changes

- **Managing partner.** Change the landing introduction and full biography together. The “Read Lisa’s profile” link targets `/about/#lisa-crum`. The landscape illustrates the practice area.
- **Team member.** Copy an article in the About page’s `.entries` and give it a unique ID. Preserve an existing ID when revising a bio so its bookmarked URL keeps working.
- **Service or matter.** Copy a section in `.services`. Give the section and heading unique IDs, update `aria-labelledby`, and write a practice description and a concrete matter summary.
- **Contact information.** Edit the visible text and the `mailto:` and `tel:` links in [src/shared/contact.html](src/shared/contact.html). Both Firm and Contact Us pick up the change. The copy button reads the displayed email address.
- **Navigation.** Edit the `pages` array in the Vite config when a label or destination changes. Keep each destination’s HTML title, description, and links consistent.

Run `npm run build` and check each URL with `npm run preview`. Review the active link, keyboard focus, profile anchors, and contact actions at phone and desktop widths. The biography and matter copy remains illustrative until the firm supplies its final text.

<details>
<summary>Hero image provenance</summary>

The landscape is illustrative and was created with built-in ImageGen. Generation prompt:

> Use case: photorealistic-natural. Create a landscape-format fine art editorial photograph for a minimalist energy law practice. One sculptural steel lattice electricity transmission tower in the right third, a line of more distant smaller pylons following a ridge through overlapping rolling forested mountains, a layer of low morning fog, luminous silver-sage sky. Sophisticated muted deep pine and warm gray-green palette with atmospheric depth. Medium-format landscape photography, natural fine grain and subtle late morning light, credible power lines. Compose in a horizontal 3:2 frame with tower tops comfortably inside the frame. The photograph fills the frame edge to edge, no text, no graphics, no border.

</details>

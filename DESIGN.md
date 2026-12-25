# Design and maintenance

The Firm landing page introduces managing partner Lisa Crum and links to her profile, services, and shared contact details. The footer links to three sections of the Website Policies page. Ordinary links support direct visits, bookmarking, keyboard navigation, and browser history with scripting disabled.

## Where to edit

| File | Content |
| --- | --- |
| [index.html](index.html) | Featured partner and contact details above a two-column overview of the firm and its practice areas |
| [about/index.html](about/index.html) | Lisa Crum’s profile, practice, and approach to client work |
| [services/index.html](services/index.html) | Practice areas and an illustrative matter for each |
| [contact/index.html](contact/index.html) | Contact options and what to include in a first inquiry |
| [legal/index.html](legal/index.html) | Draft terms of use, privacy information, and website policy linked from the footer |
| [src/shared/](src/shared/) | Header, footer, browser icons, and email/phone block reused across pages |
| [logos/](logos/) | Approved logos, editable artwork, PNG exports, and browser icons. See the [file guide](logos/README.txt) for variants. |
| [src/styles.css](src/styles.css) | All visual settings and responsive layouts |
| [src/main.ts](src/main.ts) | Optional copy-email button on the Contact page |
| [src/sections.ts](src/sections.ts) | Opening-screen section breaks and links to content below the fold |
| [vite.config.ts](vite.config.ts) | Page list, navigation labels, and build-time HTML assembly |

Vite fills the `<!-- shared:icons -->`, `<!-- shared:header -->`, `<!-- shared:footer -->`, and `<!-- shared:contact -->` markers during development and production builds. The main navigation marks its active link with `aria-current="page"`. The production build also includes the legal page. The output in `dist/` is ready to serve from a site root. Edit source files and rebuild to change it.

## Global theme

Edit `:root` at the top of the stylesheet. The component rules below use these properties on every page.

| Change | Global properties |
| --- | --- |
| Header and active link | `--masthead`, `--masthead-ink`, and `--masthead-secondary` set contrast. `--signal` sets the active underline and keyboard focus. |
| Page palette | `--paper`, `--surface`, `--ink`, `--muted`, and `--rule`. Keep `--accent`, `--accent-hover`, and `--on-accent` legible together. |
| Type | `--font-display` for headings and navigation, `--font-body` for prose, and `--font-utility` for role labels. The logo SVGs include the lettering as paths. |
| Layout | `--page-width`, `--gutter`, `--section-pad`, and `--column-gap` control the page grid. The hero photograph scales at its original landscape proportions. |

For a sans-serif heading theme, set `--font-display: var(--font-body)`. The header uses the horizontal logo at widths up to 48rem or heights up to 30rem. Keep the media query in [header.html](src/shared/header.html) aligned with the stylesheet.

At widths up to 44rem the columns stack. On the desktop homepage, section spacing follows the window height. Shorter windows use two compact contact rows and a single-row footer. Elsewhere the section script can move a partially visible group to the next screen and add a jump link. Keep the 44rem breakpoint in the script and stylesheet in sync.

## Common content changes

- **Managing partner.** Change the landing introduction and full biography together. Keep the Attorney Profile page anchors `#lisa-crum` and `#approach` for the “Read more about us” and “Approach to Representation” links.
- **Service or matter.** Copy a section in `.services`. Give the section and heading unique IDs, update `aria-labelledby`, and write a practice description and a concrete matter summary.
- **Contact information.** Edit the visible text and the `mailto:` and `tel:` links in [src/shared/contact.html](src/shared/contact.html). Both Firm and Contact pick up the change. The copy button reads the displayed email address.
- **Navigation.** Edit the `pages` array in the Vite config when a label or destination changes. Keep each destination’s HTML title, description, and links consistent.

Run `npm run build` and check each URL with `npm run preview`. Review the active link, keyboard focus, profile anchors, and contact actions at phone and desktop widths. The biography and matter copy remains illustrative until the firm supplies its final text.

<details>
<summary>Hero image provenance</summary>

The landscape is illustrative and was created with built-in ImageGen. Generation prompt:

> Use case: photorealistic-natural. Create a landscape-format fine art editorial photograph for a minimalist energy law practice. One sculptural steel lattice electricity transmission tower in the right third, a line of more distant smaller pylons following a ridge through overlapping rolling forested mountains, a layer of low morning fog, luminous silver-sage sky. Sophisticated muted deep pine and warm gray-green palette with atmospheric depth. Medium-format landscape photography, natural fine grain and subtle late morning light, credible power lines. Compose in a horizontal 3:2 frame with tower tops comfortably inside the frame. The photograph fills the frame edge to edge, no text, no graphics, no border.

</details>

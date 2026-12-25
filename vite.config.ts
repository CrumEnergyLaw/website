import { readFileSync } from "node:fs";
import { relative } from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";

// These pages appear in the main navigation. The legal page is linked from the footer.
const pages = [
  { label: "Firm", url: "/" },
  { label: "Attorney Profile", url: "/about/" },
  { label: "Practice Areas", url: "/services/" },
  { label: "Contact", url: "/contact/" },
];
const root = fileURLToPath(new URL(".", import.meta.url));
const shared = fileURLToPath(new URL("./src/shared/", import.meta.url));

export default defineConfig({
  appType: "mpa",
  build: {
    rolldownOptions: { input: [...pages.map(({ url }) => `.${url}index.html`), "./legal/index.html"] },
  },
  plugins: [{
    name: "shared-page-html",
    transformIndexHtml: {
      order: "pre",
      handler(html, { filename }) {
        const path = relative(root, filename).split("\\").join("/");
        const links = pages.map(({ label, url }) => {
          const current = path === `${url.slice(1)}index.html` ? ' aria-current="page"' : "";
          return `<a href="${url}"${current}>${label}</a>`;
        });
        return html
          .replace(/<!-- shared:(header|footer|contact|icons) -->/g, (_, name: string) =>
            readFileSync(`${shared}${name}.html`, "utf8"))
          .replace("<!-- page-links -->", links.join("\n        "));
      },
    },
    handleHotUpdate({ file, server }) {
      if (file.startsWith(shared)) {
        server.ws.send({ type: "full-reload" });
        return [];
      }
    },
  }],
});

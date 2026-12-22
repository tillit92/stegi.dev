// Runs after `vite build`: writes the rendered page into dist/index.html, so
// search engines and link previews see the content without running JavaScript,
// and creates dist/404.html, which Netlify serves with a real 404 status.
import { readFile, rm, writeFile } from "node:fs/promises";
import { render } from "../dist-ssr/entry-server.js";

const dist = new URL("../dist/", import.meta.url);
const ROOT = '<div id="root"></div>';

const replaceOnce = (html, search, value) => {
  if (html.match(search) === null) {
    throw new Error(`prerender: ${search} not found in index.html`);
  }
  return html.replace(search, () => value);
};

const template = await readFile(new URL("index.html", dist), "utf8");

const home = replaceOnce(
  template,
  ROOT,
  `<div id="root" data-prerendered="/">${render("/")}</div>`
);

let notFound = replaceOnce(template, ROOT, `<div id="root">${render("/404")}</div>`);
notFound = replaceOnce(notFound, /<title>.*?<\/title>/s, "<title>Page not found | Til Stegmüller</title>");
notFound = replaceOnce(notFound, /<meta name="robots"[^>]*>/, '<meta name="robots" content="noindex" />');
notFound = replaceOnce(notFound, /<link rel="canonical"[^>]*>/, "");
notFound = replaceOnce(notFound, /<script type="application\/ld\+json">.*?<\/script>/s, "");

await writeFile(new URL("index.html", dist), home);
await writeFile(new URL("404.html", dist), notFound);
await rm(new URL("../dist-ssr/", import.meta.url), { recursive: true });
console.log("prerendered index.html and 404.html");

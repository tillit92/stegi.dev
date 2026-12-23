// Runs after `vite build`: writes the rendered page into dist/index.html, so
// search engines and link previews see the content without running JavaScript,
// and creates dist/404.html, which Netlify serves with a real 404 status, and
// dist/thanks/index.html, where the contact form lands after sending.
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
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

// Pages that search engines should not list
const unlisted = (url, title) => {
  let html = replaceOnce(template, ROOT, `<div id="root">${render(url)}</div>`);
  html = replaceOnce(html, /<title>.*?<\/title>/s, `<title>${title} | Til Stegmüller</title>`);
  html = replaceOnce(html, /<meta name="robots"[^>]*>/, '<meta name="robots" content="noindex" />');
  html = replaceOnce(html, /<link rel="canonical"[^>]*>/, "");
  return replaceOnce(html, /<script type="application\/ld\+json">.*?<\/script>/s, "");
};

await writeFile(new URL("index.html", dist), home);
await writeFile(new URL("404.html", dist), unlisted("/404", "Page not found"));
await mkdir(new URL("thanks/", dist), { recursive: true });
await writeFile(new URL("thanks/index.html", dist), unlisted("/thanks", "Message sent"));
await rm(new URL("../dist-ssr/", import.meta.url), { recursive: true });
console.log("prerendered index.html, 404.html and thanks/index.html");

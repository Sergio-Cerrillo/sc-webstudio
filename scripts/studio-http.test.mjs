// Production HTML checks: no credentials, external writes or real contact submissions.
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { contactDraft } from "../lib/contact.ts";

const draft = new URL(
  contactDraft({
    name: " Ana & Co ",
    email: "ana+tienda@example.com",
    message: "Quiero una web &subject=otro\n¡Gracias!",
  }),
);
assert.equal(draft.pathname, "info@scwebstudio.tech");
assert.equal(draft.searchParams.get("subject"), "Hablemos de mi proyecto");
assert.equal(
  draft.searchParams.get("body"),
  "Nombre: Ana & Co\nEmail: ana+tienda@example.com\n\nQuiero una web &subject=otro\n¡Gracias!",
);
assert.equal(
  [...draft.searchParams].length,
  2,
  "User input cannot inject mail parameters",
);

const origin = "http://127.0.0.1:3311";
const canonicalOrigin = "https://www.scwebstudio.tech";
const server = spawn(
  process.execPath,
  ["node_modules/next/dist/bin/next", "start", "-H", "127.0.0.1", "-p", "3311"],
  { stdio: ["ignore", "pipe", "pipe"] },
);
let log = "";
server.stdout.on("data", (chunk) => {
  log += chunk;
});
server.stderr.on("data", (chunk) => {
  log += chunk;
});
const decode = (text) => text.replace(/&amp;/g, "&");
const attribute = (tag, name) =>
  decode(tag.match(new RegExp(`\\b${name}="([^"]*)"`))?.[1] || "");
const documents = new Map();
try {
  let ready = false;
  for (let attempt = 0; attempt < 100; attempt++) {
    try {
      if ((await fetch(origin)).ok) {
        ready = true;
        break;
      }
    } catch {}
    await new Promise((resolve) => setTimeout(resolve, 200));
  }
  assert.ok(ready, `Server failed to start: ${log}`);
  const sitemapResponse = await fetch(`${origin}/sitemap.xml`);
  assert.equal(sitemapResponse.status, 200);
  const sitemap = await sitemapResponse.text();
  const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(
    (match) => match[1],
  );
  assert.equal(urls.length, 7);
  const titles = new Set(),
    descriptions = new Set(),
    resources = new Set();
  for (const url of urls) {
    assert.ok(url.startsWith(canonicalOrigin));
    const path = new URL(url).pathname;
    const response = await fetch(`${origin}${path}`);
    assert.equal(response.status, 200, path);
    const html = await response.text();
    documents.set(path, html);
    assert.equal(
      (html.match(/<h1(?:\s|>)/g) || []).length,
      1,
      `One visible H1: ${path}`,
    );
    assert.ok(!/<h1[^>]*(?:hidden|sr-only|opacity-0)/.test(html));
    const title = html.match(/<title>(.*?)<\/title>/)?.[1];
    assert.ok(title && !titles.has(title), `Unique title: ${path}`);
    titles.add(title);
    const meta = [...html.matchAll(/<meta\b[^>]*>/g)].map((match) => match[0]);
    const description = attribute(
      meta.find((tag) => attribute(tag, "name") === "description") || "",
      "content",
    );
    assert.ok(
      description && !descriptions.has(description),
      `Unique description: ${path}`,
    );
    descriptions.add(description);
    assert.ok(meta.some((tag) => attribute(tag, "property") === "og:image"));
    assert.ok(
      !meta.some(
        (tag) =>
          attribute(tag, "name") === "robots" &&
          attribute(tag, "content").includes("noindex"),
      ),
    );
    const canonical = [...html.matchAll(/<link\b[^>]*>/g)]
      .map((match) => match[0])
      .find((tag) => attribute(tag, "rel") === "canonical");
    assert.equal(
      new URL(attribute(canonical || "", "href")).href.replace(/\/$/, ""),
      url.replace(/\/$/, ""),
    );
    const scripts = [
      ...html.matchAll(
        /<script type="application\/ld\+json">(.*?)<\/script>/gs,
      ),
    ];
    assert.equal(scripts.length, 1);
    const schema = JSON.parse(scripts[0][1]);
    assert.ok(schema["@graph"].length >= 2);
    assert.match(html, /<header\b[^>]*>\s*<div\b[^>]*\bdata-nosnippet=""/, path);
    assert.match(html, /<footer\b[^>]*>\s*<div\b[^>]*\bdata-nosnippet=""/, path);
    if (path === "/") {
      const website = schema["@graph"].find((node) => node["@type"] === "WebSite");
      assert.equal(website?.name, "SC WebStudio");
      assert.equal(website?.alternateName, "SCWebStudio");
      assert.equal(website?.url, `${canonicalOrigin}/`);

      const icon = [...html.matchAll(/<link\b[^>]*>/g)]
        .map((match) => match[0])
        .find((tag) => attribute(tag, "rel") === "icon");
      assert.equal(attribute(icon || "", "sizes"), "96x96");
      const iconResponse = await fetch(new URL(attribute(icon, "href"), origin));
      assert.equal(iconResponse.status, 200);
      assert.equal(iconResponse.headers.get("content-type"), "image/png");
      const png = Buffer.from(await iconResponse.arrayBuffer());
      assert.equal(png.readUInt32BE(16), 96);
      assert.equal(png.readUInt32BE(20), 96);
    }
    for (const match of html.matchAll(/<(?:img|script|link)\b[^>]*>/g)) {
      const tag = match[0];
      const src =
        attribute(tag, "src") ||
        (attribute(tag, "rel") === "stylesheet" ? attribute(tag, "href") : "");
      if (src.startsWith("/")) resources.add(src);
    }
  }
  const home = documents.get("/");
  assert.ok(home.indexOf('id="inicio"') < home.indexOf("<h1"));
  assert.ok(home.indexOf('id="estudio"') < home.indexOf("<h1"));
  for (const line of ["Imagine It.", "Experience It.", "Digitalize It."])
    assert.ok(home.includes(line));
  assert.ok(
    home.includes("Diseño web en Mallorca para hacer crecer tu negocio."),
  );
  assert.ok(!home.includes("Enterprise SaaS Studio"));
  assert.ok(
    !/style="[^"]*opacity:0(?:;|\")/.test(
      home.match(/<main[^>]*>(.*?)<\/main>/s)?.[1] || "",
    ),
    "Server HTML remains visible without JS",
  );
  for (const field of ["name", "email", "message"]) {
    assert.ok(home.includes(`for="${field}"`));
    assert.ok(home.includes(`id="${field}"`));
  }
  assert.ok(home.includes("Preparar correo"));
  assert.ok(home.includes('aria-controls="studio-mobile-menu"'));
  assert.equal((home.match(/class="project-trigger"/g) || []).length, 9);
  // Crawl every internal commercial link and its fragment.
  const checked = new Set();
  for (const [path, html] of documents) {
    for (const match of html.matchAll(/<a\b[^>]*>/g)) {
      const href = attribute(match[0], "href");
      if (!href.startsWith("/") && !href.startsWith("#")) continue;
      const url = new URL(href, `${origin}${path}`);
      if (url.pathname === "/propuestas/acceso") continue; // Separate authenticated suite.
      assert.ok(
        documents.has(url.pathname),
        `Known commercial destination: ${href}`,
      );
      if (url.hash)
        assert.ok(
          documents.get(url.pathname).includes(`id="${url.hash.slice(1)}"`),
          `Fragment: ${href}`,
        );
      checked.add(url.pathname + url.hash);
    }
  }
  for (const resource of resources)
    assert.equal((await fetch(`${origin}${resource}`)).status, 200, resource);
  assert.equal((await fetch(`${origin}/opengraph-image`)).status, 200);
  const robots = await (await fetch(`${origin}/robots.txt`)).text();
  assert.ok(robots.includes(`Sitemap: ${canonicalOrigin}/sitemap.xml`));
  assert.ok(robots.includes("Disallow: /propuestas"));
  assert.ok(!robots.includes("Disallow: /\n"));
  for (const path of ["/esta-pagina-no-existe", "/servicio-inventado"])
    assert.equal((await fetch(`${origin}${path}`)).status, 404);
  for (const path of [
    "/rizos-te-amo",
    "/bossbirthday/27",
    "/bossbirthday/27/admin",
    "/propuestas/acceso",
  ]) {
    const response = await fetch(`${origin}${path}`);
    assert.equal(response.status, 200, path);
    const html = await response.text();
    assert.match(html, /name="robots" content="[^"]*noindex/);
    assert.ok(
      !html.includes(`rel="canonical" href="${canonicalOrigin}"`),
      `No home canonical inherited: ${path}`,
    );
  }
  assert.ok(!log.includes("Error:"), log);
  console.log(
    `PASS: ${documents.size} páginas, metadatos únicos, JSON-LD, ${checked.size} enlaces, ${resources.size} recursos, 404 y noindex. No se envían mensajes.`,
  );
} finally {
  server.kill("SIGTERM");
  setTimeout(() => server.kill("SIGKILL"), 3000).unref();
}

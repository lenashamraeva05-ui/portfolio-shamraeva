import assert from "node:assert/strict";
import { fileURLToPath } from "node:url";
import { access, readFile, stat, readdir } from "node:fs/promises";
import test from "node:test";

async function render(pathname = "") {
  const filePath = pathname ? `../dist/client${pathname}/index.html` : "../dist/client/index.html";
  return readFile(new URL(filePath, import.meta.url), "utf8");
}

test("renders the portfolio homepage and project imagery", async () => {
  const html = await render();
  assert.match(html, /Helen Shamraeva/);
  assert.match(html, /og-portfolio\.jpg/);
  assert.match(html, /Available for work/);
  assert.match(html, /id="work"/);
  assert.match(html, /T-Bank Statist/);
  assert.match(html, /tbank-statist-hero\.webp/);
  assert.match(html, /EHU Museums/);
  assert.match(html, /Zernote/);
  assert.match(html, /Whispers of the City/);
  assert.match(html, /TableQuest/);
  assert.match(html, /EHU IT Hub - Social/);
  assert.match(html, /EHU IT Hub - Landing/);
  assert.match(html, /EHU IT Hub - Portal/);
  assert.match(html, /Let&#x27;s chat/);
  assert.match(html, /LinkedIn/);
  assert.match(html, /https:\/\/www\.linkedin\.com\/in\/elena-shamraeva-a73464393/);
  assert.match(html, /Telegram/);
  assert.match(html, /WhatsApp/);
  assert.match(html, /href="\/about\/"/);
  assert.match(html, /href="\/resume\/"/);
  assert.doesNotMatch(html, /href="\/blog"/);
  assert.match(html, /role="tablist"/);
  assert.match(html, /role="tab"/);
  assert.match(html, /aria-selected="true"/);
  assert.match(html, /aria-controls="t-bank-statist-panel"/);
});

test("renders the standalone about, resume and blog pages", async () => {
  const [aboutResponse, resumeResponse, blogResponse] = await Promise.all([
    render("/about"),
    render("/resume"),
    render("/blog"),
  ]);

  const [about, resume, blog] = await Promise.all([aboutResponse, resumeResponse, blogResponse]);

  assert.match(about, /I’m a team player/);
  assert.match(about, /wife, homemaker, mother of two four-legged companions, and friend/);
  assert.match(about, /about-opening-lanyard/);
  assert.match(about, /https:\/\/www\.instagram\.com\/ftr0ys_emmm\?stkn=MW16YXg5NmxtNDg2bw==/);
  assert.doesNotMatch(about, /https:\/\/google\.com\//);
  assert.doesNotMatch(about, /Product thinking,<br\/>with a visual point of view/);
  assert.doesNotMatch(about, /Visual designer/);
  assert.doesNotMatch(about, /Fascinated by logic, structure/);
  assert.match(resume, /Experience at a glance/);
  assert.match(resume, /Passionate about user-centered design/);
  assert.match(resume, /Information architecture/);
  assert.match(resume, /Customer development/);
  assert.doesNotMatch(resume, /Workshop hosting/);
  assert.match(resume, /lena\.shamraeva\.05@gmail\.com/);
  assert.match(resume, /href="mailto:lena\.shamraeva\.05@gmail\.com"/);
  assert.match(resume, /Eastbourne, UK/);
  assert.match(resume, /\+44 7956 042838/);
  assert.match(resume, /href="tel:\+447956042838"/);
  assert.match(resume, /English<!--[\s\S]*?--> <em>B2<\/em>/);
  assert.match(resume, /Russian<!--[\s\S]*?--> <em>Native<\/em>/);
  assert.doesNotMatch(resume, /Portuguese/);
  assert.doesNotMatch(resume, /Selected experience/);
  assert.match(resume, /Yandex Practicum/);
  assert.match(resume, /UX Research for Designers/);
  assert.match(resume, /Grade: 160 hours/);
  assert.match(resume, /Moscow Polytechnic University/);
  assert.match(resume, /Bachelor&#x27;s degree, Graphic Design/);
  assert.doesNotMatch(resume, /Research-led,<br\/>detail-focused/);
  assert.match(blog, /<h1>Blog<\/h1>/);
  assert.match(blog, /Design systems/);
  assert.match(blog, /How I turn messy interviews/);
});

test("ships GitHub Pages metadata and fallback files", async () => {
  const cname = await readFile(new URL("../dist/client/CNAME", import.meta.url), "utf8");
  const fallback = await readFile(new URL("../dist/client/404.html", import.meta.url), "utf8");

  assert.equal(cname.trim(), "elena.shamraeva.co.uk");
  assert.match(fallback, /ghp-path/);
});

test("ships the real project visuals and processed portrait", async () => {
  await Promise.all([
    access(new URL("../public/projects/tbank-statist-hero.png", import.meta.url)),
    access(new URL("../public/projects/tbank-statist-cover.png", import.meta.url)),
    access(new URL("../public/projects/ehu-museums-overview.png", import.meta.url)),
    access(new URL("../public/projects/zernote-jobs-tree.png", import.meta.url)),
    access(new URL("../public/elena-portrait-blue-v1.png", import.meta.url)),
  ]);
});

test("all rendered local images, scripts, styles and route links exist in the export", async () => {
  for (const pathname of ["", "/about", "/resume", "/blog"]) {
    const html = await render(pathname);
    const references = [...html.matchAll(/(?:src|href|poster)="(\/[^"?#]*)(?:[^"\s]*)"/g)];
    for (const [, path] of references) {
      if (path.startsWith("//")) continue;
      const file = /\.[a-z0-9]+$/i.test(path) ? path : `${path.replace(/\/$/, "")}/index.html`;
      await assert.doesNotReject(access(new URL(`../dist/client${file}`, import.meta.url)), `${pathname || "/"}: ${path}`);
    }
    assert.match(html, /<main[^>]+id="main-content"/);
  }
});

test("keeps heavyweight visuals deferred and video network loading opt-in", async () => {
  const home = await render();
  const about = await render("/about");
  assert.match(home, /<video[^>]+preload="none"/);
  assert.doesNotMatch(home, /<video[^>]+src=/);
  assert.doesNotMatch(about, /rel="modulepreload"[^>]+href="[^"]*Lanyard/);
  assert.match(about, /Interactive Helen Shamraeva profile card/);
});

test("GitHub Pages restoration preserves local paths and rejects external redirects", async () => {
  const { restoreLocalPath } = await import("../lib/navigation.mjs");
  const origin = "https://elena.shamraeva.co.uk";
  assert.equal(restoreLocalPath("/about?from=home#about", origin), "/about?from=home#about");
  assert.equal(restoreLocalPath("/resume?ghp-path=%2Fabout&x=1", origin), "/resume?x=1");
  for (const path of [null, "", "about", "https://example.com", "//example.com/path", "/\\example.com/path"]) {
    assert.equal(restoreLocalPath(path, origin), null, String(path));
  }
});

test("adapts static RSC MIME checks without accepting HTML fallbacks", async () => {
  const { githubPagesRsc } = await import("../lib/github-pages-rsc-plugin.mjs");
  const plugin = githubPagesRsc();
  const source = 'if (!type.startsWith("text/x-component")) return false; return type.startsWith("text/x-component");';
  const result = plugin.transform(source, "/node_modules/vinext/dist/server/app-browser-entry.js");
  const accepts = new Function("type", result.code);
  assert.equal(accepts("application/octet-stream"), true);
  assert.equal(accepts("text/x-component; charset=utf-8"), true);
  assert.equal(accepts("text/html"), false);
  assert.throws(() => plugin.transform("changed upstream", "/node_modules/vinext/dist/server/app-browser-entry.js"));
});

test("uses the exported homepage RSC filename and retains other route paths", async () => {
  const { githubPagesRsc } = await import("../lib/github-pages-rsc-plugin.mjs");
  const source = 'const beforeHash = href.split("#")[0]; const queryIndex = beforeHash.indexOf("?"); const pathname = queryIndex === -1 ? beforeHash : beforeHash.slice(0, queryIndex); return pathname;';
  const result = githubPagesRsc().transform(source, "/node_modules/vinext/dist/server/app-rsc-cache-busting.js");
  const route = new Function("href", result.code);
  assert.equal(route("/"), "/index");
  assert.equal(route("/about/?from=home"), "/about/");
  await access(new URL("../dist/client/index.rsc", import.meta.url));
});

test("keeps typography in normal case and the contact illustration in document flow", async () => {
  for (const path of ["", "/about", "/resume", "/blog"]) {
    assert.doesNotMatch(await render(path), /[\u2013\u2014]/);
  }
  const css = await readFile(new URL("../app/globals.css", import.meta.url), "utf8");
  assert.doesNotMatch(css, /text-transform:\s*uppercase/);
  const home = await render();
  assert.doesNotMatch(home, /welcome-sticker/);
  assert.match(home.split('<footer class="site-footer"')[1], /class="footer-character"/);
  const about = await render("/about");
  assert.match(about, /class="about-opening-lanyard"[^>]*><\/div>/);
});

test("versions static route payload requests across production deployments", async () => {
  const { githubPagesRsc } = await import("../lib/github-pages-rsc-plugin.mjs");
  const modulePath = new URL("../node_modules/vinext/dist/server/app-rsc-cache-busting.js", import.meta.url);
  const source = await readFile(modulePath, "utf8");
  const result = githubPagesRsc().transform(source, modulePath.pathname);
  assert.match(result.code, /url.searchParams.set\("__release",/);
});

test("sends contact notes directly and retains delivery failures", async () => {
  const html = await render();
  assert.match(html, /Or leave a note here/);
  const { submitContactNote } = await import("../lib/contact-note.mjs");
  let payload;
  await submitContactNote({message: "Portfolio feedback", email: "visitor@example.com"}, async (url, options) => {
    assert.match(url, /^https:\/\/formsubmit.co\/ajax\//);
    payload = JSON.parse(options.body);
    return {ok: true, json: async () => ({success: true})};
  });
  assert.equal(payload.message, "Portfolio feedback");
  assert.equal(payload._replyto, "visitor@example.com");
  await assert.rejects(submitContactNote({message: "   "}));
  await assert.rejects(submitContactNote({message: "Feedback"}, async () => ({ok: false})));
});

test("records the Zernote project as concluded in November 2026", async () => {
  const home = await render();
  const resume = await render("/resume");
  assert.match(home, /Startup project · concluded Nov 2026/);
  assert.doesNotMatch(home, /Active startup|Zernote is becoming/);
  assert.match(resume, /Feb 2026 - Nov 2026/);
  assert.match(resume, /English/);
  assert.doesNotMatch(resume, /Feb 2026 - Present/);
});





test("combines teamwork, handoff, human + AI and UK context into one accessible section", async () => {
  const html = await render();
  assert.match(html, /Why me\?/);
  for (const id of ["foundation", "workflow", "human-ai", "uk"]) {
    assert.match(html, new RegExp(`id="why-me-tab-${id}"`));
    assert.match(html, new RegExp(`id="why-me-panel-${id}"`));
  }
  assert.match(html, /The future of research and design is human \+ AI/);
  assert.doesNotMatch(html, /why-me-tab-research|why-me-tab-handoff|Pattern thinking|why-me-note/);
  assert.match(html, /class="clay-media"/);
  assert.match(html, /junior and mid-level roles/);
  assert.doesNotMatch(html, /class="ai-practice"|class="clay-section"/);
  assert.ok(html.indexOf('id="why-me-title"') < html.indexOf('id="work"'));
  assert.match(html, /application\/ld\+json/);
});


test("streams the unchanged physics binary instead of parsing base64 JS", async () => {
  const { rapierWasm } = await import("../lib/rapier-wasm-plugin.mjs");
  const { createRequire } = await import("node:module");
  const require = createRequire(import.meta.url);
  const entry = require.resolve("@dimforge/rapier3d-compat").replace(/rapier\.cjs$/, "rapier.mjs");
  const source = await readFile(entry, "utf8");
  const encoded = source.match(/lg\.toByteArray\("(AGFzb[A-Za-z0-9+/=]+)"\)/)[1];
  const transformed = rapierWasm().transform(source, entry).code;
  assert.doesNotMatch(transformed, /module_or_path:[^}]+}\.buffer/);
  assert.doesNotMatch(transformed, /lg\.toByteArray\("AGFzb/);
  const url = transformed.match(/fetch\("([^" ]+\.wasm)"\)/)[1];
  const bytes = await readFile(new URL(`../dist/client${url}`, import.meta.url));
  assert.deepEqual(bytes, Buffer.from(encoded, "base64"));
  assert.equal(WebAssembly.validate(bytes), true);
  const compressedUrl = transformed.match(/fetch\("([^" ]+\.wasm\.bin)"\)/)[1];
  const packed = await readFile(new URL(`../dist/client${compressedUrl}`, import.meta.url));
  assert.ok(packed.length < bytes.length * .45);
  const decoded = await new Response(new Blob([packed]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();
  assert.deepEqual(Buffer.from(decoded), bytes);
});

test("static route cache keys do not vary with irrelevant server headers", async () => {
  const { githubPagesRsc } = await import("../lib/github-pages-rsc-plugin.mjs");
  const file = new URL("../node_modules/vinext/dist/server/app-rsc-cache-busting.js", import.meta.url);
  const result = githubPagesRsc().transform(await readFile(file, "utf8"), file.pathname);
  assert.doesNotMatch(result.code, /setRscCacheBustingSearchParam\(url, await compute/);
  assert.match(result.code, /__release/);
});

test("never hides an entire route behind an entrance animation", async () => {
  const css = await readFile(new URL("../app/globals.css", import.meta.url), "utf8");
  assert.doesNotMatch(css, /animation:\s*route-enter/);
});


test("uses direct HTML navigation without waiting for the RSC router", async () => {
  for (const route of ["", "/about", "/resume"]) {
    const html = await render(route);
    assert.match(html, /href="\/resume\/" data-static-navigation="true"/);
    assert.match(html, /href="\/about\/" data-static-navigation="true"/);
  }
  const source = await readFile(new URL("../app/components/StaticLink.tsx", import.meta.url), "utf8");
  assert.doesNotMatch(source, /next\/link|preventDefault|router\.push/);
  assert.match(source, /link.as = "document"/);
});

test("gates physics imports on desktop and hides the mobile card container", async () => {
  const component = await readFile(new URL("../app/components/AboutVisuals.tsx", import.meta.url), "utf8");
  assert.match(component, /return desktop \? <DesktopProfileCard \/> : null/);
  const warmup = await readFile(new URL("../lib/prewarm-about.ts", import.meta.url), "utf8");
  assert.match(warmup, /!window.matchMedia\("\(min-width: 761px\)"\).matches/);
  const css = await readFile(new URL("../app/globals.css", import.meta.url), "utf8");
  assert.match(css, /@media \(max-width: 760px\)\s*{\s*\.about-opening-lanyard { display: none !important; }/);
});


test("accepts a late contact confirmation without aborting at 20 seconds", async (t) => {
  t.mock.timers.enable({ apis: ["setTimeout"] });
  const { submitContactNote } = await import("../lib/contact-note.mjs");
  let signal;
  let confirm;
  const pending = submitContactNote({ message: "A late confirmation" }, async (_url, options) => {
    signal = options.signal;
    return new Promise(resolve => { confirm = resolve; });
  });
  t.mock.timers.tick(30000);
  assert.equal(signal.aborted, false);
  confirm({ ok: true, json: async () => ({ success: true }) });
  assert.deepEqual(await pending, { activationPending: false });
});

test("does not label lost contact confirmations as definite delivery failures", async (t) => {
  t.mock.timers.enable({ apis: ["setTimeout"] });
  const { submitContactNote, ContactDeliveryUnknownError } = await import("../lib/contact-note.mjs");
  const pending = submitContactNote({ message: "Slow request" }, async (_url, options) => new Promise((_resolve, reject) => {
    options.signal.addEventListener("abort", () => reject(new DOMException("Aborted", "AbortError")));
  }));
  const result = assert.rejects(pending, ContactDeliveryUnknownError);
  t.mock.timers.tick(90001);
  await result;
  await assert.rejects(submitContactNote({ message: "Lost response" }, async () => { throw new TypeError("Network error"); }), ContactDeliveryUnknownError);
  await assert.rejects(submitContactNote({ message: "Gateway timeout" }, async () => ({ ok: false, status: 504 })), ContactDeliveryUnknownError);
  await assert.rejects(submitContactNote({ message: "Invalid response" }, async () => ({ ok: true, json: async () => { throw new SyntaxError("Invalid JSON"); } })), ContactDeliveryUnknownError);
});


test("ships bounded responsive variants for all portfolio images", async () => {
  const manifest = JSON.parse(await readFile(new URL("../lib/image-manifest.json", import.meta.url), "utf8"));
  for (const [original, image] of Object.entries(manifest)) {
    assert.ok(image.sources.length > 0, original);
    for (const source of [...image.sources, ...(image.avifSources ?? [])]) {
      assert.ok(source.width <= 1200, `${original}: oversized responsive image`);
      assert.notEqual(source.src, original, `${original}: original must not be a srcset candidate`);
      await access(new URL(`../dist/client${source.src}`, import.meta.url));
    }
  }
  for (const pathname of ["", "/about", "/resume"]) {
    const html = await render(pathname);
    for (const [, attributes] of html.matchAll(/<img\b([^>]+)>/g)) {
      const original = attributes.match(/src="([^"]+)"/)?.[1];
      if (original && manifest[original]) assert.fail(`Unoptimized fallback image: ${original}`);
    }
  }
});


test("analytics stores explicit consent and safely handles expired or unavailable storage", async () => {
  const { readConsent, saveConsent } = await import("../lib/analytics.ts");
  let value = null;
  const storage = { getItem: () => value, setItem: (_key, next) => { value = next; } };
  assert.equal(readConsent(storage), null);
  saveConsent("denied", storage);
  assert.equal(readConsent(storage), "denied");
  saveConsent("granted", storage);
  assert.equal(readConsent(storage), "granted");
  value = JSON.stringify({ value: "granted", at: Date.now() - 181 * 86400000 });
  assert.equal(readConsent(storage), null);
  value = "broken json";
  assert.equal(readConsent(storage), null);
  assert.doesNotThrow(() => saveConsent("denied", { setItem() { throw Error("blocked"); } }));
});

test("analytics requires consent and a production host before making vendor requests", async () => {
  const { installClarity } = await import("../lib/analytics.ts");
  const scripts = [];
  const listeners = new Map();
  class Element { closest() { return this; } }
  const win = {
    location: { hostname: "elena.shamraeva.co.uk" }, Element,
    IntersectionObserver: class { observe() {} unobserve() {} disconnect() {} },
    addEventListener: (name, fn) => listeners.set(name, fn), removeEventListener: name => listeners.delete(name),
    requestAnimationFrame: () => 1, cancelAnimationFrame() {},
  };
  const doc = {
    getElementById: id => scripts.find(script => script.id === id),
    createElement: () => ({}), head: { appendChild: script => scripts.push(script) },
    querySelectorAll: () => [],
    addEventListener: (name, fn) => listeners.set(name, fn), removeEventListener: name => listeners.delete(name),
  };
  installClarity(null, win, doc);
  installClarity("denied", win, doc);
  assert.equal(scripts.length, 0);
  win.location.hostname = "localhost";
  installClarity("granted", win, doc);
  assert.equal(scripts.length, 0);
  win.location.hostname = "elena.shamraeva.co.uk";
  const cleanup = installClarity("granted", win, doc);
  assert.deepEqual(win.clarity.q[0], ["consentv2", { analytics_Storage: "granted", ad_Storage: "denied" }]);
  assert.equal(scripts[0].src, "https://www.clarity.ms/tag/zbzw8aajuk");
  assert.equal(scripts[0].async, true);
  const tab = new Element(); tab.id = "zernote-direction";
  tab.protocol = ""; tab.hostname = ""; tab.pathname = "";
  listeners.get("click")({ target: tab });
  assert.ok(win.clarity.q.some(args => args[0] === "event" && args[1] === "tab_zernote-direction"));
  cleanup();
  assert.equal(listeners.size, 0);
  installClarity("granted", win, doc)();
  assert.equal(scripts.length, 1);
});


test("shows the reconstructed interface studies before other projects and keeps the process heading visible", async () => {
  const html = await render();
  assert.ok(html.indexOf('id="style"') < html.indexOf('id="more-work-title"'));
  assert.match(html, /Company1 CRM interface study/);
  assert.match(html, /Elena Sh/);
  const study = html.slice(html.indexOf('class="vertex-stage'), html.indexOf("</article>", html.indexOf('class="vertex-stage')));
  assert.doesNotMatch(study, /<(?:button|input|form|dialog)\b/);
  assert.doesNotMatch(html, /Explore full size|Expand VertexPoint/);
  assert.match(html, /New company/);
  assert.doesNotMatch(html, /INTERFACE EXPLORATIONS|style-vertexpoint-dark/);
  const about = await render("/about");
  assert.doesNotMatch(about, /class="principles-heading"/);
  assert.doesNotMatch(html, /class="principles-heading"/);
  assert.doesNotMatch(html, /class="principles-heading" data-reveal/);
  assert.match(html, /NDA · Startup project/);
  assert.match(html, /aria-label="EHU exhibition progress"/);
  const progress = html.match(/class="museum-copy-progress"[\s\S]*?<\/div>/)?.[0];
  assert.equal((progress?.match(/--segment:/g) ?? []).length, 8);
  const resume = await render("/resume");
  assert.doesNotMatch(resume, /Visit my portfolio/);
});

test("clay variations share the same canvas and visible area", async () => {
  const { default: sharp } = await import("sharp");
  const areas = [];
  for (const name of ["teamwork", "handoff", "human-ai", "uk"]) {
    const {data, info} = await sharp(fileURLToPath(new URL(`../public/blue-clay-${name}-balanced.webp`, import.meta.url))).ensureAlpha().raw().toBuffer({resolveWithObject: true});
    assert.equal(info.width, 880);
    assert.equal(info.height, 880);
    let area = 0, xsum = 0, ysum = 0;
    for (let y=0;y<880;y++) for (let x=0;x<880;x++) {
      const alpha = data[(y*880+x)*4+3]/255;
      area += alpha; xsum += x*alpha; ysum += y*alpha;
    }
    areas.push(area);
    assert.ok(Math.abs(xsum/area - 440) < 3, `${name}: off-centre horizontally`);
    assert.ok(Math.abs(ysum/area - 440) < 3, `${name}: off-centre vertically`);
  }
  assert.ok(Math.max(...areas)/Math.min(...areas) < 1.02);
});


test("keeps initial JavaScript and gallery thumbnails within the performance budget", async () => {
  const html = await render();
  const scripts = [...new Set([...html.matchAll(/(?:src|href)="(\/assets\/[^"?#]+\.js)"/g)].map(match => match[1]))];
  let scriptBytes = 0;
  for (const url of scripts) scriptBytes += (await stat(new URL(`../dist/client${url}`, import.meta.url))).size;
  assert.ok(scriptBytes < 450000, `Initial referenced JS: ${scriptBytes} bytes`);
  const manifest = JSON.parse(await readFile(new URL("../lib/image-manifest.json", import.meta.url), "utf8"));
  let galleryBytes = 0;
  for (const [url, image] of Object.entries(manifest)) {
    if (!url.startsWith("/projects/other-")) continue;
    const thumbnail = image.avifSources.find(source => source.width >= 320);
    assert.equal(thumbnail.width, 320);
    galleryBytes += (await stat(new URL(`../dist/client${thumbnail.src}`, import.meta.url))).size;
  }
  assert.ok(galleryBytes < 128000, `Gallery thumbnails: ${galleryBytes} bytes`);
});


test("keeps card geometry unchanged while reducing texture resolution and model size", async () => {
  const assets = JSON.parse(await readFile(new URL("../lib/model-manifest.json", import.meta.url), "utf8"));
  const original = await readFile(new URL("../public/card.glb", import.meta.url));
  const optimized = await readFile(new URL(`../dist/client${assets.card}`, import.meta.url));
  const parse = bytes => {
    const jsonLength = bytes.readUInt32LE(12);
    return { json: JSON.parse(bytes.subarray(20,20+jsonLength).toString()), binary: bytes.subarray(28+jsonLength) };
  };
  const before = parse(original), after = parse(optimized);
  const textures = new Set(before.json.images.map(image=>image.bufferView));
  for (const [index,view] of before.json.bufferViews.entries()) {
    if (textures.has(index)) continue;
    const changed = after.json.bufferViews[index];
    assert.deepEqual(before.binary.subarray(view.byteOffset ?? 0,(view.byteOffset ?? 0)+view.byteLength),after.binary.subarray(changed.byteOffset ?? 0,(changed.byteOffset ?? 0)+changed.byteLength));
  }
  assert.ok(optimized.length < 250000);
  const {default: sharp} = await import("sharp");
  for (const image of after.json.images) {
    const view = after.json.bufferViews[image.bufferView];
    const metadata = await sharp(after.binary.subarray(view.byteOffset,view.byteOffset+view.byteLength)).metadata();
    assert.ok(metadata.width <= 1024 && metadata.height <= 1024);
  }
});

test("ships the compact video used by the portfolio", async () => {
  const directory = new URL("../dist/client/projects/", import.meta.url);
  const files = (await readdir(directory)).filter(file => /^t-bank-overview-[a-f0-9]{10}\.webm$/.test(file));
  assert.equal(files.length, 1);
  const video = await readFile(new URL(files[0], directory));
  assert.ok(video.length < 450000);
  // WebM AlphaMode is retained so the animation keeps its transparent background.
  assert.ok(video.includes(Buffer.from([0x53, 0xc0, 0x81, 0x01])));
});

test("shows navigation feedback before hydration and skips non-page clicks", async () => {
  const { runInNewContext } = await import("node:vm");
  const source = await readFile(new URL("../lib/navigation-bootstrap.ts", import.meta.url), "utf8");
  const script = source.split("String.raw`")[1].split("`;")[0];
  const attributes = new Map();
  const listeners = {};
  const microtasks = [];
  class Element { closest() { return this; } }
  const root = { setAttribute: (name, value) => attributes.set(name, value), removeAttribute: name => attributes.delete(name) };
  runInNewContext(script, {
    document: { documentElement: root, addEventListener: (name, callback) => { listeners[name] = callback; } },
    location: new URL("https://elena.shamraeva.co.uk/"), navigator: {}, Element,
    HTMLScriptElement: {}, URL, setTimeout: () => 1, clearTimeout: () => {},
    queueMicrotask: callback => microtasks.push(callback),
    addEventListener: (name, callback) => { listeners[name] = callback; },
  });
  function click(href, options = {}) {
    const link = Object.assign(new Element(), { href, target: "", hasAttribute: name => options.download && name === "download" });
    const event = { target: link, button: 0, ...options };
    listeners.click(event);
    return event;
  }
  for (const [href, options] of [
    ["https://elena.shamraeva.co.uk/#work", {}],
    ["https://example.com/", {}],
    ["https://elena.shamraeva.co.uk/resume/", { ctrlKey: true }],
    ["https://elena.shamraeva.co.uk/resume.pdf", { download: true }],
  ]) { click(href, options); assert.equal(attributes.size, 0); }
  click("https://elena.shamraeva.co.uk/resume/");
  assert.equal(attributes.get("data-navigation-pending"), "true");
  listeners.pageshow();
  assert.equal(attributes.size, 0);
  const cancelled = click("https://elena.shamraeva.co.uk/about/");
  cancelled.defaultPrevented = true;
  microtasks.forEach(callback => callback());
  assert.equal(attributes.size, 0);
  for (const route of ["", "/about", "/resume"]) {
    const html = await render(route);
    assert.match(html, /class="navigation-feedback" role="status"/);
    assert.match(html, /Loading page…/);
    assert.match(html, /speculationrules/);
  }
});


test("renders three hover-only studies and moves the process to About", async () => {
  const html = await render(), about = await render("/about");
  assert.equal((html.match(/class="style-showcase-card"/g) ?? []).length, 3);
  assert.ok(html.indexOf("Company1 CRM") < html.indexOf("Forma experiment"));
  assert.ok(html.indexOf("Forma experiment") < html.indexOf("Orbit creative"));
  const studies = html.slice(html.indexOf('id="style"'),html.indexOf('id="more-work-title"'));
  assert.doesNotMatch(studies, /<(?:button|input|select|dialog)\b/);
  assert.match(studies, /New experiment/);
  const forma = studies.slice(studies.indexOf('class="experiment-stage"'), studies.indexOf('class="flow-stage"'));
  assert.doesNotMatch(forma, /[А-Яа-яЁё]/);
  assert.doesNotMatch(studies, /black bear|flow-remote-cursor/);
  assert.match(studies, /arctic fox/);
  assert.match(studies, /Image Generator/);
  assert.doesNotMatch(html, /id="design-process"/);
  assert.doesNotMatch(about, /id="design-process"/);
  assert.doesNotMatch(about, /Design process cycle/);
  const css = await readFile(new URL("../app/components/VertexCRM.css",import.meta.url),"utf8");
  assert.match(css,/zoom: var\(--crm-scale\)/);
  assert.doesNotMatch(css,/transform: scale\(var\(--crm-scale\)\)/);
});

test("starts Zernote previews early and bounds mobile image resolution", async () => {
  const html = await render();
  const panel = html.slice(html.indexOf('id="zernote-panel"'));
  const image = panel.match(/<img[^>]*alt="Zernote research collage[^>]*>/)?.[0];
  assert.ok(image);
  assert.match(image,/loading="eager"/);
  const manifest = JSON.parse(await readFile(new URL("../lib/image-manifest.json",import.meta.url),"utf8"));
  const zernote = manifest["/projects/zernote-hero-collage.optimized.webp"];
  const mobile = zernote.avifSources.find(source=>source.width===640);
  assert.ok((await stat(new URL(`../dist/client${mobile.src}`,import.meta.url))).size < 25000);
  const about = await render("/about");
  assert.match(about,/class="about-photo-gallery"/);
  const sources = [...html.matchAll(/<source media="\(max-width: 760px\)"[^>]+srcSet="([^"]+)"/g)];
  assert.ok(sources.length > 5);
  for(const [,srcset] of sources) for(const candidate of srcset.split(",")) assert.ok(Number(candidate.trim().split(" ").at(-1).slice(0,-1))<=640);
});


test("exports the detailed idea case with a homepage entry and local design assets", async () => {
  const home = await render();
  const page = await render("/work/ideas");
  assert.ok(home.indexOf('id="style"') < home.indexOf('id="featured-case-title"'));
  assert.ok(home.indexOf('id="featured-case-title"') < home.indexOf('id="more-work-title"'));
  assert.match(home, /href="\/work\/ideas\/"/);
  for (const chapter of ["compare", "capture", "evidence"]) assert.ok(page.includes(`id="${chapter}"`));
  assert.match(page, /New idea/);
  assert.match(page, /Hypothesis template/);
  assert.match(page, /Table settings/);
  assert.match(page, /ideas-type-icon/);
  assert.doesNotMatch(page, /type="checkbox"/);
  assert.match(page, /id="case-process-title"/);
  assert.doesNotMatch(page, /class="case-eyebrow"/);
  assert.doesNotMatch(page, /[А-Яа-яЁё]/);
  assert.match(page, /ideas-evidence is-supporting/);
  assert.match(page, /ideas-evidence is-contradicting/);
  assert.match(page, /Contradicting signal/);
  assert.doesNotMatch(page, /https:\/\/www\.figma\.com\/api\/mcp\/asset/);
  const assets = [...page.matchAll(/src="(\/case-ideas\/[^"?]+)"/g)].map(m => m[1]);
  assert.ok(assets.length > 0);
  for (const src of new Set(assets)) assert.ok((await stat(new URL(`../dist/client${src}`, import.meta.url))).size > 0);
});


test("uses one compact shared footer on each inner page", async () => {
  for (const route of ["/about", "/resume", "/blog", "/work/ideas"]) {
    const html = await render(route);
    assert.equal((html.match(/class="portfolio-inner-footer"/g) ?? []).length, 1, route);
    assert.match(html, /aria-label="Footer navigation"/);
    assert.doesNotMatch(html, /class="case-outro"|class="inner-footer"/);
  }
});

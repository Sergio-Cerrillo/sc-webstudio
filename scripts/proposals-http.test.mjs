// Runs the real production Next server with one ephemeral test access key.
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { randomBytes } from "node:crypto";

const keepServing = process.argv.includes("--serve");
const port = Number(process.env.PROPOSALS_TEST_PORT || 3310);
const origin = `http://localhost:${port}`;
const key = process.env.PROPOSALS_TEST_KEY || randomBytes(24).toString("hex");
const rsvpKey = randomBytes(24).toString("hex");
const child = spawn(
  process.execPath,
  ["node_modules/next/dist/bin/next", "start", "-H", "127.0.0.1", "-p", String(port)],
  {
    env: {
      ...process.env,
      PROPOSALS_ACCESS_KEY: key,
      BOSSBIRTHDAY_ADMIN_KEY: rsvpKey,
      NEXT_PUBLIC_SUPABASE_URL: "",
      SUPABASE_SERVICE_ROLE_KEY: "",
      BUSINESS_SUITE_SUPABASE_PUBLISHABLE_KEY: "",
    },
    stdio: ["ignore", "pipe", "pipe"],
  },
);
let serverLog = "";
child.stdout.on("data", (chunk) => {
  serverLog += chunk;
});
child.stderr.on("data", (chunk) => {
  serverLog += chunk;
});
const cleanup = () => {
  child.kill("SIGTERM");
  // Ensure the temporary server exits even if a library retains open handles.
  setTimeout(() => child.kill("SIGKILL"), 5000).unref();
};
process.on("SIGINT", () => {
  cleanup();
  process.exit();
});
process.on("SIGTERM", () => {
  cleanup();
  process.exit();
});
try {
  let ready = false;
  for (let i = 0; i < 80; i++) {
    try {
      const r = await fetch(`${origin}/propuestas/acceso`);
      if (r.ok) {
        ready = true;
        break;
      }
    } catch {}
    await new Promise((resolve) => setTimeout(resolve, 250));
  }
  assert.ok(ready, serverLog);
  const request = (path, opts = {}) =>
    fetch(`${origin}${path}`, { redirect: "manual", ...opts });
  const post = (fields, extra = {}) =>
    request("/propuestas/session", {
      method: "POST",
      headers: { Origin: origin, "X-Forwarded-For": "qa-http", ...extra },
      body: new URLSearchParams(fields),
    });
  const paths = ["/propuestas", "/propuestas/business-suite", "/propuestas/ryanair", "/propuestas/ryanair/flight-sky.png", "/propuestas/ryanair/avion-volando.mp4", "/propuestas/mercadona", "/propuestas/mercadona/hero-portada.jpg", "/propuestas/mercadona/hero.mp4", "/propuestas/mercadona/cesta-portada.jpg", "/propuestas/mercadona/cesta-animacion.mp4"];
  paths.push("/propuestas/renfe", "/propuestas/renfe/ave-cinematic.png", "/propuestas/renfe/spanish-landscape.png", "/propuestas/renfe/tren-animacion.mp4", "/propuestas/renfe/tren-portada.jpg");
  const padel = "/propuestas/padel-la-porciuncula";
  paths.push(...["", "/reservas/tenis", "/admin/calendario", "/profesor/asistencia?clase=1", "/alumno", "/padel-court.png", "/tennis-courts.png"].map((path) => padel + path));
  paths.push(`${padel}/animacion-padel-tenis-scroll.mp4`, `${padel}/padel-tenis-portada.jpg`, `${padel}/club-animacion-scroll.mp4`, `${padel}/club-portada.jpg`, `${padel}/logo-club.png`);
  paths.push(`${padel}/padel-cierre-scroll.mp4`, `${padel}/padel-cierre-portada.jpg`);
  for (const path of paths) {
    const r = await request(path);
    assert.equal(r.status, 307, path);
    assert.ok(r.headers.get("location").includes("/propuestas/acceso?next="));
    assert.match(r.headers.get("cache-control"), /no-store/);
    assert.match(r.headers.get("x-robots-tag"), /noindex/);
  }
  console.log("✓ Rutas profundas y originales privados sin sesión → acceso");
  for (const path of [
    "/%70ropuestas/construccions-germans-moya/fachada.webp",
    "/propuestas%2fconstruccions-germans-moya%2ffachada.webp",
    "/x/%252e%252e/propuestas/construccions-germans-moya/fachada.webp",
  ]) {
    const response = await request(path);
    assert.ok(
      [307, 308, 400, 404].includes(response.status),
      `Archivo expuesto por URL codificada: ${path}`,
    );
  }
  const bypass = await request(paths[0], {
    headers: {
      "x-middleware-subrequest":
        "middleware:middleware:middleware:middleware:middleware",
    },
  });
  assert.equal(bypass.status, 307);
  const rsc = await request(`${paths[0]}?_rsc=qa`, { headers: { RSC: "1" } });
  assert.equal(rsc.status, 307);
  assert.equal(
    (await post({ key }, { Origin: "https://evil.example" })).status,
    403,
  );
  const wrong = await post({ key: "incorrecta" });
  assert.match(wrong.headers.get("location"), /error=key/);
  const directLogin = await post({ key });
  assert.equal(directLogin.status, 303);
  assert.equal(new URL(directLogin.headers.get("location")).pathname, "/propuestas/business-suite");
  const login = await post({ key, next: `${paths[0]}?seccion=detalle` });
  assert.equal(login.status, 303);
  assert.equal(new URL(login.headers.get("location")).pathname, paths[0]);
  assert.equal(new URL(login.headers.get("location")).search, "?seccion=detalle");
  const setCookie = login.headers.get("set-cookie");
  for (const flag of [
    "HttpOnly",
    "Secure",
    "SameSite=strict",
    "Max-Age=28800",
    "Path=/propuestas",
  ])
    assert.ok(setCookie.toLowerCase().includes(flag.toLowerCase()), flag);
  const accessHTML = await (await request("/propuestas/acceso")).text();
  assert.match(accessHTML, /logo-full-w\.png/);
  assert.match(accessHTML, /logo-full-b\.png/);
  assert.match(accessHTML, /Palabra clave/);
  const cookie = setCookie.split(";")[0];
  const retiredPath = "/propuestas/ai-office";
  for (const suffix of ["", "/acceso", "/crm", "/oficina", "/pipeline", "/oportunidades", "/empleados", "/prospeccion", "/tareas", "/actividad", "/configuracion", "/automatizaciones", "/oficina/estado", "/oficina/eventos", "/actions", "/prospeccion/acciones", "/oportunidades/acciones"]) {
    const path = retiredPath + suffix;
    const response = await request(path, { headers: { Cookie: cookie } });
    assert.equal(response.status, 404, path);
    if (path.endsWith("acciones") || path.endsWith("actions")) {
      assert.equal((await request(path, { method: "POST", headers: { Cookie: cookie, Origin: origin } })).status, 404, path);
    }
  }
  console.log("✓ Módulo retirado y endpoints inaccesibles con sesión válida");

  for (const path of paths) {
    const response = await request(path, { headers: { Cookie: cookie } });
    assert.equal(response.status, 200, path);
    assert.match(
      response.headers.get("cache-control"),
      /no-store/,
      `Caché del recurso privado: ${path}`,
    );
  }
  const catalogHTML = await (await request("/propuestas", { headers: { Cookie: cookie } })).text();
  assert.match(catalogHTML, /href="\/propuestas\/business-suite"/);
  const business = await request("/propuestas/business-suite", { headers: { Cookie: cookie } });
  assert.equal(business.status, 200);
  const businessHTML = await business.text();
  assert.match(businessHTML, /SC Business Suite/);
  assert.match(businessHTML, /href="\/propuestas\/business-suite\?vista=propuestas">Propuestas<\/a>/);
  const businessCatalog = await request("/propuestas/business-suite?vista=propuestas", { headers: { Cookie: cookie } });
  assert.equal(businessCatalog.status, 200);
  assert.match(await businessCatalog.text(), /href="\/propuestas\/mercadona"/);
  const businessAction = (originHeader) => request("/propuestas/business-suite/acciones", {
    method: "POST", headers: { Cookie: cookie, Origin: originHeader },
    body: new URLSearchParams({ intent: "lead-new" }),
  });
  assert.equal((await businessAction("https://example.invalid")).status, 403);
  const ownerRequired = await businessAction(origin);
  assert.equal(ownerRequired.status, 303);
  assert.equal(new URL(ownerRequired.headers.get("location")).searchParams.get("estado"), "acceso");
  assert.equal((await request("/api/diagnostico", { method: "POST", headers: { Origin: origin } })).status, 503);
  assert.ok(!catalogHTML.includes(retiredPath));
  assert.match(catalogHTML, /Ryanair/);
  assert.match(catalogHTML, /href="\/propuestas\/mercadona"/);
  assert.match(catalogHTML, /href="\/propuestas\/renfe"/);
  assert.ok(catalogHTML.includes(`href="${padel}"`));
  const padelHTML = await (await request(padel, { headers: { Cookie: cookie } })).text();
  assert.ok(padelHTML.includes(`href="${padel}/reservas/padel"`));
  assert.ok(padelHTML.includes(`src="${padel}/animacion-padel-tenis-scroll.mp4"`));
  assert.ok(padelHTML.includes(`poster="${padel}/padel-tenis-portada.jpg"`));
  assert.ok(padelHTML.includes(`href="#padel-descubre-el-club"`));
  assert.ok(padelHTML.includes(`src="${padel}/club-animacion-scroll.mp4"`));
  assert.ok(padelHTML.includes(`src="${padel}/padel-cierre-scroll.mp4"`));
  assert.ok(padelHTML.includes(`poster="${padel}/padel-cierre-portada.jpg"`));
  assert.ok(padelHTML.includes(`src="${padel}/logo-club.png"`));
  assert.ok(!padelHTML.includes("padel-scroll-progress"));
  const padelRange = await request(`${padel}/animacion-padel-tenis-scroll.mp4`, {
    headers: { Cookie: cookie, Range: "bytes=0-1023" },
  });
  assert.equal(padelRange.status, 206);
  assert.match(padelRange.headers.get("content-type"), /video\/mp4/);
  assert.equal((await padelRange.arrayBuffer()).byteLength, 1024);
  const attendanceHTML = await (await request(`${padel}/profesor/asistencia?clase=1`, { headers: { Cookie: cookie } })).text();
  assert.ok(attendanceHTML.includes(`class="is-active" href="${padel}/profesor/asistencia"`));
  const renfeHTML = await (await request("/propuestas/renfe", { headers: { Cookie: cookie } })).text();
  assert.match(renfeHTML, /EL VIAJE/);
  assert.match(renfeHTML, /id="destinos"/);
  assert.match(renfeHTML, /<video[^>]*\ssrc="\/propuestas\/renfe\/tren-animacion\.mp4"/);
  const trainRange = await request("/propuestas/renfe/tren-animacion.mp4", {
    headers: { Cookie: cookie, Range: "bytes=0-1023" },
  });
  assert.equal(trainRange.status, 206);
  assert.match(trainRange.headers.get("content-type"), /video\/mp4/);
  assert.equal((await trainRange.arrayBuffer()).byteLength, 1024);
  const mercadonaHTML = await (await request("/propuestas/mercadona", { headers: { Cookie: cookie } })).text();
  const mercadonaVideos = [...mercadonaHTML.matchAll(/<video[^>]*\ssrc="([^"]+)"/g)];
  assert.deepEqual(mercadonaVideos.map((match) => match[1]), ["/propuestas/mercadona/hero.mp4"]);
  assert.match(mercadonaHTML, /MIL POSIBILIDADES/i);
  for (const id of ["relato", "frescos", "productos", "esencia", "mc-online", "final"])
    assert.ok(mercadonaHTML.includes(`id="${id}"`), `Sección Mercadona ausente: ${id}`);
  assert.match(mercadonaHTML, /Empezar mi compra online/);
  for (const image of ["produce-hero.png", "produce-basket.png"]) {
    const privatePath = `/propuestas/mercadona/${image}`;
    assert.equal((await request(privatePath)).status, 307);
    assert.equal((await request(privatePath, { headers: { Cookie: cookie } })).status, 200);
  }
  for (const video of ["hero.mp4", "cesta-animacion.mp4"]) {
    const range = await request(`/propuestas/mercadona/${video}`, {
      headers: { Cookie: cookie, Range: "bytes=0-1023" },
    });
    assert.equal(range.status, 206, video);
    assert.equal((await range.arrayBuffer()).byteLength, 1024, video);
  }
  assert.match(catalogHTML, /href="\/propuestas\/ryanair"/);
  const landingHTML = await (await request("/propuestas/ryanair", { headers: { Cookie: cookie } })).text();
  assert.match(landingHTML, /READY TO/);
  assert.match(landingHTML, /De imaginarlo/);
  assert.match(landingHTML, /id="flight-search"/);
  assert.match(landingHTML, /aria-labelledby="booking-title"/);
  assert.match(landingHTML, /Buscar vuelos/);
  assert.match(landingHTML, /Sin reservas reales/);
  assert.match(landingHTML, /type="button" aria-disabled="true"/);
  assert.match(landingHTML, /Independent redesign concept/);
  assert.doesNotMatch(landingHTML, /<video[^>]*\sposter=/);
  assert.match(landingHTML, /src="\/propuestas\/ryanair\/avion-volando.mp4"/);
  const videoRange = await request("/propuestas/ryanair/avion-volando.mp4", {
    headers: { Cookie: cookie, Range: "bytes=0-1023" },
  });
  assert.equal(videoRange.status, 206);
  assert.match(videoRange.headers.get("content-type"), /video\/mp4/);
  assert.equal((await videoRange.arrayBuffer()).byteLength, 1024);
  assert.ok(!catalogHTML.includes("Germans Moya"));
  for (const path of [
    "/propuestas/construccions-germans-moya",
    "/propuestas/construccions-germans-moya/admin",
    "/propuestas/construccions-germans-moya/fachada.webp",
  ]) {
    assert.equal((await request(path, { headers: { Cookie: cookie } })).status, 404, path);
  }
  const tampered = await request(paths[0], {
    headers: { Cookie: cookie + "x" },
  });
  assert.equal(tampered.status, 307);
  const optimizer = await request(
    "/_next/image?url=%2Fpropuestas%2Fconstruccions-germans-moya%2Ffachada.webp&w=640&q=75",
  );
  assert.equal(optimizer.status, 403);
  const optimizerEncoded = await request(
    "/_next/image?url=%2F%2570ropuestas%2Fconstruccions-germans-moya%2Ffachada.webp&w=640&q=75",
  );
  assert.equal(optimizerEncoded.status, 403);
  console.log(
    "✓ Firma, cookie de producción, retorno a URL profunda, CSRF, RSC y optimizador",
  );
  const logout = await post({ intent: "logout" }, { Cookie: cookie });
  assert.equal(logout.status, 303);
  assert.match(logout.headers.get("set-cookie"), /Max-Age=0/);
  assert.equal((await request(paths[0])).status, 307);
  const root = await request("/");
  assert.equal(root.status, 200);
  const publicHTML = await root.text();
  assert.ok(publicHTML.includes('href="/propuestas/acceso"'));
  assert.match(publicHTML, /Acceso privado a propuestas/);
  assert.equal((await request("/bossbirthday/27")).status, 200);
  const admin = await request("/bossbirthday/27/admin");
  assert.equal(admin.headers.get("referrer-policy"), "no-referrer");
  const rsvpApi = "/api/bossbirthday/27/rsvps";
  for (const [path, options] of [
    [rsvpApi, { headers: { Authorization: `Bearer ${rsvpKey}` } }],
    [`${rsvpApi}?key=${rsvpKey}`, {}],
  ]) {
    const response = await request(path, options);
    assert.equal(response.status, 200);
    assert.match(response.headers.get("cache-control"), /private, no-store/);
    assert.deepEqual((await response.json()).rsvps, []);
  }
  assert.equal((await request(rsvpApi, { headers: { Authorization: "Bearer incorrecto" } })).status, 401);
  assert.equal((await request("/logo/logo-w.png")).status, 200);
  assert.equal(
    (await request("/_next/image?url=%2Flogo%2Flogo-w.png&w=256&q=75")).status,
    200,
  );
  assert.match(
    await (await request("/robots.txt")).text(),
    /Disallow: \/propuestas/,
  );
  console.log(
    "✓ Cierre privado, portfolio, ruta existente, logo público y robots",
  );
  for (let i = 0; i < 7; i++)
    await post({ key: "incorrecta" }, { "X-Forwarded-For": "qa-rate-limited" });
  const limited = await post({ key }, { "X-Forwarded-For": "qa-rate-limited" });
  assert.match(limited.headers.get("location"), /error=limit/);
  console.log(
    "✓ Límite de intentos local: no acepta la clave después del bloqueo",
  );
  if (keepServing) {
    console.log(
      `Vista de QA disponible en ${origin} (servidor de prueba aislado)`,
    );
    await new Promise(() => {});
  }
} catch (error) {
  console.error(error);
  console.error(serverLog);
  process.exitCode = 1;
} finally {
  cleanup();
}

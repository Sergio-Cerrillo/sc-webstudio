import test from "node:test"
import assert from "node:assert/strict"
import { readFile } from "node:fs/promises"
import { stripTypeScriptTypes } from "node:module"
import {
  authConfigured,
  proposalOrigin,
  createSession,
  validSession,
  safeReturnPath,
  SESSION_TTL,
} from "../lib/proposals/auth.ts"

test("Sesión HMAC: firma, expiración, rotación y configuración ausente", async () => {
  process.env.PROPOSALS_ACCESS_KEY = "prueba"
  assert.equal(authConfigured(), true)
  const now = Date.now()
  const session = await createSession(now)
  assert.equal(await validSession(session, now), true)
  assert.equal(await validSession(`${session}x`, now), false)
  assert.equal(await validSession(session, now + SESSION_TTL * 1000 + 1), false)
  process.env.PROPOSALS_ACCESS_KEY = "rotated-test-only-key"
  assert.equal(await validSession(session, now), false)
  delete process.env.PROPOSALS_ACCESS_KEY
  assert.equal(await validSession(session, now), false)
})

test("El límite de intentos funciona sin configurar servicios externos", async () => {
  const source = (
    await readFile(
      new URL("../lib/proposals/rate-limit.ts", import.meta.url),
      "utf8",
    )
  ).replace('import "server-only"', "")
  const compiled = stripTypeScriptTypes(source)
  const { allowLogin } = await import(
    `data:text/javascript;base64,${Buffer.from(compiled).toString("base64")}`
  )
  for (let i = 0; i < 6; i++)
    assert.equal(await allowLogin("client-demo"), true)
  assert.equal(await allowLogin("client-demo"), false)
  assert.equal(await allowLogin("other-client-demo"), true)
})

test("El origen público se obtiene de la petición sin otra variable de entorno", () => {
  assert.equal(
    proposalOrigin(
      "http://localhost:3000/propuestas/session",
      new Headers({ host: "portfolio.example", "x-forwarded-proto": "https" }),
    ),
    "https://portfolio.example",
  )
})

test("Retorno tras login limita destinos a /propuestas y evita bucles", () => {
  assert.equal(
    safeReturnPath("/propuestas/ejemplo?seccion=detalle"),
    "/propuestas/ejemplo?seccion=detalle",
  )
  for (const path of [
    "https://evil.example/propuestas",
    "//evil.example/propuestas",
    "/propuestas/acceso",
    "/propuestas/session",
    "/propuestas-otra",
    "/\\evil.example",
    "/propuestas/\r\nLocation:evil",
  ])
    assert.equal(safeReturnPath(path), "/propuestas")
})

import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { createHash, randomUUID } from "node:crypto";
import { pathToFileURL } from "node:url";
import { test } from "node:test";

const modulePath = process.env.BUSINESS_SUITE_PGLITE_MODULE;
if (!modulePath) throw new Error("Indica la ruta local a PGlite en BUSINESS_SUITE_PGLITE_MODULE.");
const { PGlite } = await import(pathToFileURL(modulePath));
const fixture = `
  create role anon;
  create role authenticated;
  create role service_role;
  create schema auth;
  create table auth.users(id uuid primary key);
  create function auth.jwt() returns jsonb language sql stable as $$
    select coalesce(nullif(current_setting('request.jwt.claims', true), ''), '{}')::jsonb
  $$;
  create function auth.uid() returns uuid language sql stable as $$ select (auth.jwt()->>'sub')::uuid $$;
  create table public.bossbirthday_27_rsvps(id int primary key);
  insert into public.bossbirthday_27_rsvps values (42);
  alter table public.bossbirthday_27_rsvps enable row level security;
  create policy rsvp on public.bossbirthday_27_rsvps using (false);
`;

test("Business Suite preserves shared data, isolates owners and records confirmed intake", async () => {
  const db = await PGlite.create();
  try {
    await db.exec(fixture);
    await db.exec(await readFile(new URL("../supabase/migrations/20261212000300_business_suite.sql", import.meta.url), "utf8"));
    const owner = randomUUID();
    const another = randomUUID();
    const requestId = randomUUID();
    const secret = "1".repeat(64);
    const digest = createHash("sha256").update(secret).digest("hex");
    await db.query("insert into auth.users values ($1),($2)", [owner, another]);
    await db.query("insert into business_suite.owners values ($1)", [owner]);
    await db.query("insert into business_suite.intake_config values(true,decode($1,'hex'),'fixture-1')", [digest]);
    await db.exec(await readFile(new URL("../supabase/checks/business_suite_verify.sql", import.meta.url), "utf8"));
    const as = async (role, id, anonymous = false) => {
      await db.exec("reset role");
      await db.query("select set_config('request.jwt.claims', $1, false)", [JSON.stringify({ sub: id, is_anonymous: anonymous })]);
      await db.exec(`set role ${role}`);
    };
    const intake = async (key, id, overrides = {}) => {
      const input = {
        name: "Contacto sintético", company: "Empresa sintética", email: "studio@example.test",
        phone: "", website: "", sector: "deporte", objective: "procesos",
        message: "Solicitud comercial de prueba.", attribution: { utm_source: "fixture" },
        consent: true, privacy_version: "fixture-1", ...overrides,
      };
      return (await db.query("select business_suite.accept_lead($1,$2,$3,$4) as outcome", [key, "2".repeat(64), id, JSON.stringify(input)])).rows[0].outcome;
    };
    await as("anon");
    await assert.rejects(db.query("select * from business_suite.leads"), { code: "42501" });
    assert.equal(await intake("not-allowed", requestId), "unavailable");
    assert.equal(await intake(secret, requestId, { consent: false }), "invalid");
    assert.equal(await intake(secret, requestId, { privacy_version: "other" }), "invalid");
    assert.equal(await intake(secret, requestId), "accepted");
    assert.equal(await intake(secret, requestId), "accepted");
    for (let index = 0; index < 7; index++) assert.equal(await intake(secret, randomUUID()), "accepted");
    assert.equal(await intake(secret, randomUUID()), "limited");

    for (const [user, anonymous] of [[another, false], [owner, true]]) {
      await as("authenticated", user, anonymous);
      assert.equal((await db.query("select business_suite.is_owner() as result")).rows[0].result, false);
      assert.deepEqual((await db.query("select id from business_suite.leads")).rows, []);
      assert.equal((await db.query("update business_suite.leads set stage='ganado'")).affectedRows, 0);
    }
    await as("authenticated", owner);
    assert.equal((await db.query("select business_suite.is_owner() as result")).rows[0].result, true);
    assert.equal((await db.query("select count(*)::int as total from business_suite.leads")).rows[0].total, 8);
    await assert.rejects(db.query("select * from business_suite.intake_config"), { code: "42501" });
    await assert.rejects(db.query("update business_suite.leads set source='manual'"), { code: "42501" });
    await assert.rejects(db.query("delete from business_suite.leads"), { code: "42501" });
    await db.query("update business_suite.leads set stage='cualificado',qualification='encaja' where id=$1", [requestId]);
    const followup = randomUUID();
    await db.query("insert into business_suite.followups(id,lead_id,kind,title,due_on) values ($1,$2,'reunion','Revisión',current_date)", [followup, requestId]);
    await db.query("update business_suite.followups set completed_at=now() where id=$1", [followup]);
    await db.query("insert into business_suite.templates(title,body) values ('Seguimiento','Mensaje comercial de prueba')");
    const history = (await db.query("select kind from business_suite.activity where lead_id=$1 order by id", [requestId])).rows.map(({ kind }) => kind);
    assert.deepEqual(history, ["alta", "etapa", "cualificacion", "seguimiento", "completado"]);
    assert.deepEqual((await db.query("select business_suite.summary() as result")).rows[0].result, {
      stages: { nuevo: 7, cualificado: 1 }, late: 0, open: 0,
    });
    await db.exec("reset role");
    assert.equal((await db.query("select id from public.bossbirthday_27_rsvps")).rows[0].id, 42);
    assert.equal((await db.query("select count(*)::int as total from auth.users")).rows[0].total, 2);
    assert.equal((await db.query("select policyname from pg_policies where tablename='bossbirthday_27_rsvps'")).rows[0].policyname, "rsvp");
  } finally { await db.close(); }
});

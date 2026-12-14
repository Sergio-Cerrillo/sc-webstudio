import { test } from "node:test";
import assert from "node:assert/strict";
import { consentDuration, consentKeys, deniedConsent, grantedConsent, readConsent } from "../lib/analytics/model.ts";

test("consent requires a complete, current, versioned choice", () => {
  const now = 1_780_000_000_000;
  const version = "fixture-v1";
  const record = (choices, savedAt = now, revision = version) => JSON.stringify({ choices, savedAt, version: revision });
  assert.equal(readConsent(null, version, now), null);
  assert.equal(readConsent("{", version, now), null);
  assert.equal(readConsent(record({ analytics_storage: true }), version, now), null);
  assert.equal(readConsent(record(grantedConsent, now + 1), version, now), null);
  assert.equal(readConsent(record(grantedConsent, now - consentDuration), version, now), null);
  assert.equal(readConsent(record(grantedConsent, now, "old"), version, now), null);
  assert.deepEqual(readConsent(record(deniedConsent), version, now), deniedConsent);
  assert.deepEqual(readConsent(record(grantedConsent), version, now), grantedConsent);
  const analyticsOnly = { ...deniedConsent, analytics_storage: true, extra: true };
  const accepted = readConsent(record(analyticsOnly), version, now);
  assert.deepEqual(Object.keys(accepted), consentKeys);
  assert.deepEqual(accepted, { ...deniedConsent, analytics_storage: true });
});

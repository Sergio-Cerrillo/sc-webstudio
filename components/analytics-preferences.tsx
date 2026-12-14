"use client";

import { createContext, useContext } from "react";

export const AnalyticsPreferences = createContext<(() => void) | null>(null);

export function AnalyticsPreferencesButton() {
  const open = useContext(AnalyticsPreferences);
  return open && <button className="analytics-preference-link" type="button" onClick={open}>Preferencias de cookies</button>;
}

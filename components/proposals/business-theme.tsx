"use client";

import { useTheme } from "next-themes";

export function BusinessTheme() {
  const { resolvedTheme, setTheme } = useTheme();
  return <button type="button" className="suite-button" onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}>Cambiar tema</button>;
}

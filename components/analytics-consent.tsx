"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { scopeAnalytics, trackAnalytics } from "@/lib/analytics/client";
import {
  consentKeys, consentStorage, deniedConsent, grantedConsent, readConsent,
  type AnalyticsConfig, type AnalyticsPage, type Consent,
} from "@/lib/analytics/model";
import { AnalyticsPreferences } from "./analytics-preferences";
import "./analytics-consent.css";

const descriptions: Record<typeof consentKeys[number], readonly [string, string]> = {
  analytics_storage: ["Analítica", "Mide el uso de la web y el rendimiento de las páginas."],
  ad_storage: ["Almacenamiento publicitario", "Permite guardar identificadores relacionados con publicidad."],
  ad_user_data: ["Datos para publicidad", "Permite el uso de datos por Google con fines publicitarios."],
  ad_personalization: ["Publicidad personalizada", "Permite adaptar anuncios a partir de tu actividad."],
};
const contactLocations = ["footer", "diagnostico", "landing"] as const;

function contactClick(event: MouseEvent) {
  if (event.button > 1) return;
  const anchor = event.target instanceof Element ? event.target.closest("a[href]") : null;
  if (!(anchor instanceof HTMLAnchorElement)) return;
  const location = contactLocations.find((item) => item === anchor.dataset.analyticsContact) ?? "landing";
  if (anchor.protocol === "mailto:") trackAnalytics({ name: "email_click", location });
  else if (anchor.protocol === "tel:") trackAnalytics({ name: "phone_click", location });
  else if (anchor.protocol === "https:" &&
      ["wa.me", "api.whatsapp.com", "web.whatsapp.com"].includes(anchor.hostname)) {
    trackAnalytics({ name: "whatsapp_click", location });
  }
}

export function AnalyticsConsent({ config, pages, children }: {
  config: AnalyticsConfig;
  pages: AnalyticsPage[];
  children: ReactNode;
}) {
  const pathname = usePathname();
  const page = pages.find((item) => item.path === pathname);
  const [decision, setDecision] = useState<Consent | null>(null);
  const [ready, setReady] = useState(false);
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(deniedConsent);
  const preferences = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    try { setDecision(readConsent(localStorage.getItem(consentStorage), config.version)); }
    catch { setDecision(null); }
    setReady(true);
    function synchronize(event: StorageEvent) {
      if (event.key !== consentStorage && event.key !== null) return;
      setDecision(readConsent(event.newValue, config.version));
    }
    window.addEventListener("storage", synchronize);
    return () => window.removeEventListener("storage", synchronize);
  }, [config.version]);

  useEffect(() => {
    if (ready) scopeAnalytics(config, page, decision ?? deniedConsent);
  }, [config, page, ready, decision]);

  useEffect(() => {
    if (!page) return;
    document.addEventListener("click", contactClick, true);
    document.addEventListener("auxclick", contactClick, true);
    return () => {
      document.removeEventListener("click", contactClick, true);
      document.removeEventListener("auxclick", contactClick, true);
    };
  }, [page]);

  useEffect(() => {
    const dialog = preferences.current;
    if (editing && page && dialog && !dialog.open) dialog.showModal();
    else if (dialog?.open) dialog.close();
  }, [editing, page]);

  function open() {
    setDraft(decision ?? deniedConsent);
    setEditing(true);
  }

  function save(choices: Consent) {
    try { localStorage.setItem(consentStorage, JSON.stringify({ version: config.version, savedAt: Date.now(), choices })); }
    catch { /* Continue with a choice for this document when storage is blocked. */ }
    setDecision(choices);
    setEditing(false);
    scopeAnalytics(config, page, choices);
  }

  return (
    <AnalyticsPreferences.Provider value={ready && page ? open : null}>
      {children}
      {ready && page && !decision && (
        <aside className="analytics-banner" aria-labelledby="cookie-banner-title">
          <h2 id="cookie-banner-title">Tu elección sobre las cookies</h2>
          <p>Las necesarias mantienen el sitio en funcionamiento. Puedes elegir si permites la analítica y la publicidad.</p>
          <div className="analytics-actions">
            <button type="button" onClick={() => save(deniedConsent)}>Rechazar todas</button>
            <button type="button" onClick={() => save(grantedConsent)}>Aceptar todas</button>
            <button type="button" onClick={open}>Configurar</button>
          </div>
          <a href={config.cookies}>Política de cookies</a>
        </aside>
      )}
      {ready && page && (
        <dialog ref={preferences} className="analytics-dialog" aria-labelledby="cookie-options-title"
          onClose={() => setEditing(false)}>
          <div className="analytics-dialog-heading">
            <h2 id="cookie-options-title">Preferencias de cookies</h2>
            <button type="button" onClick={() => setEditing(false)}>Cerrar</button>
          </div>
          <p>Las cookies necesarias permanecen activas. Estas opciones son voluntarias y puedes cambiarlas en el pie de página.</p>
          <fieldset>
            <legend>Usos opcionales</legend>
            {consentKeys.map((key) => (
              <div className="analytics-choice" key={key}>
                <input type="checkbox" id={`consent-${key}`} checked={draft[key]}
                  aria-describedby={`consent-${key}-help`}
                  onChange={(event) => {
                    const checked = event.target.checked;
                    setDraft((current) => ({ ...current, [key]: checked }));
                  }} />
                <div>
                  <label htmlFor={`consent-${key}`}>{descriptions[key][0]}</label>
                  <p id={`consent-${key}-help`}>{descriptions[key][1]}</p>
                </div>
              </div>
            ))}
          </fieldset>
          <div className="analytics-actions">
            <button type="button" onClick={() => save(deniedConsent)}>Rechazar todas</button>
            <button type="button" onClick={() => save(grantedConsent)}>Aceptar todas</button>
            <button type="button" onClick={() => save(draft)}>Guardar preferencias</button>
          </div>
          <div className="analytics-links">
            <a href={config.cookies}>Política de cookies</a>
            <a href={config.privacy}>Privacidad</a>
          </div>
        </dialog>
      )}
    </AnalyticsPreferences.Provider>
  );
}

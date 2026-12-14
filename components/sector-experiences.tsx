"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Clock3 } from "lucide-react";
import "./sector-experiences.css";

const menu = [
  { course: "Entrantes", dish: "Coca de verduras", note: "Pimiento asado · aceituna · romero", price: "8,50 €" },
  { course: "Principales", dish: "Arroz de temporada", note: "Alcachofa · setas · caldo de verduras", price: "14,00 €" },
  { course: "Postres", dish: "Tarta de almendra", note: "Yogur · limón · almendra tostada", price: "6,50 €" },
];

export function RestaurantExperience() {
  const [course, setCourse] = useState(0);
  const [table, setTable] = useState(false);
  const dish = menu[course];
  return (
    <div className="sector-experience sector-menu" role="group" aria-label="Demostración de carta digital">
      <div className="sector-demo-label">Carta digital · Demo</div>
      <div className="menu-categories" aria-label="Categorías de la carta" role="group">
        {menu.map(({ course: label }, index) => (
          <button key={label} type="button" aria-pressed={course === index} onClick={() => setCourse(index)}>{label}</button>
        ))}
      </div>
      <div className="menu-dish" aria-live="polite">
        <div key={dish.dish} className="menu-dish-content">
          <strong>{dish.dish}</strong>
          <div><p>{dish.note}</p><span>{dish.price}</span></div>
        </div>
      </div>
      <div className="menu-reservation">
        <button type="button" onClick={() => setTable(!table)} aria-expanded={table}>Consultar mesa <ArrowUpRight size={17} aria-hidden="true" /></button>
        <span role="status">{table && "2 personas · 20:30 · Mesa de ejemplo"}</span>
      </div>
    </div>
  );
}

const wellnessTimes = {
  Lunes: ["10:00", "12:30", "17:00"],
  Miércoles: ["09:30", "11:00", "16:30"],
  Viernes: ["10:30", "13:00", "18:00"],
};

export function WellnessExperience() {
  const [service, setService] = useState("Masaje relajante");
  const [day, setDay] = useState<keyof typeof wellnessTimes>("Lunes");
  const [time, setTime] = useState("");
  const [confirmed, setConfirmed] = useState(false);
  return (
    <div className="sector-experience sector-booking" role="group" aria-label="Demostración de cita de bienestar">
      <div className="sector-demo-label">Citas · Demo</div>
      <label className="booking-service">Tratamiento
        <select value={service} onChange={(event) => { setService(event.target.value); setConfirmed(false); }}>
          <option>Masaje relajante</option>
          <option>Cuidado facial</option>
        </select>
      </label>
      <div className="booking-days" role="group" aria-label="Día de la cita">
        {(Object.keys(wellnessTimes) as (keyof typeof wellnessTimes)[]).map((label) => (
          <button key={label} type="button" aria-pressed={day === label} onClick={() => { setDay(label); setTime(""); setConfirmed(false); }}>{label}</button>
        ))}
      </div>
      <div className="booking-times" role="group" aria-label="Horas disponibles">
        {wellnessTimes[day].map((slot) => (
          <button key={slot} type="button" aria-pressed={slot === time} onClick={() => { setTime(slot); setConfirmed(false); }}><Clock3 size={14} aria-hidden="true" />{slot}</button>
        ))}
      </div>
      <button className="booking-submit" type="button" disabled={!time || confirmed} onClick={() => setConfirmed(true)}>Simular cita <ArrowUpRight size={16} aria-hidden="true" /></button>
      <div className="booking-status" role="status">
        {confirmed && <span><Check size={17} aria-hidden="true" /> Cita de ejemplo · {service} · {day}, {time}</span>}
      </div>
    </div>
  );
}

const courts = [
  { name: "Pista 1", kind: "Pádel", time: "17:00", available: true },
  { name: "Pista 2", kind: "Pádel", time: "17:30", available: false },
  { name: "Pista 3", kind: "Tenis", time: "18:00", available: true },
];

export function SportsExperience() {
  const [reserved, setReserved] = useState<string | null>(null);
  return (
    <div className="sector-experience sector-courts" role="group" aria-label="Demostración de disponibilidad de pistas">
      <div className="sector-demo-label">Pistas · Demo</div>
      <div className="courts-layout">
        <svg className="court-diagram" viewBox="0 0 160 100" fill="none" aria-hidden="true">
          <path d="M5 5h150v90H5z M80 5v90 M35 5v90 M125 5v90 M35 50h90" />
          <circle className="court-ball" cx="105" cy="31" r="5" data-selected={reserved !== null} />
        </svg>
        <div>
          <ul className="court-list">
            {courts.map((court) => (
              <li key={court.name}>
                <button type="button" disabled={!court.available} aria-pressed={reserved === court.name} onClick={() => setReserved(reserved === court.name ? null : court.name)}>
                  <span><strong>{court.name}</strong><small>{court.kind} · {court.time}</small></span>
                  <span>{reserved === court.name ? "Elegida" : court.available ? "Libre" : "Ocupada"}</span>
                </button>
              </li>
            ))}
          </ul>
          <p className="court-status" role="status">{reserved ? `${reserved} · Reserva de ejemplo` : "Selecciona una pista libre."}</p>
        </div>
      </div>
    </div>
  );
}

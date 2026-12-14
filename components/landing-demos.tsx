"use client";

import { useState } from "react";

const menu = {
  es: {
    categories: ["Para empezar", "Principales", "Postres"],
    dishes: [
      ["Coca de verduras asadas", "Masa crujiente, pimiento, cebolla y aceite de oliva.", "Gluten"],
      ["Arroz de verduras", "Arroz meloso con alcachofas, setas y caldo de verduras.", "Apio"],
      ["Tarta de almendra", "Bizcocho de almendra y vainilla con crema de yogur.", "Almendra, huevo, leche"],
    ],
    allergens: "Alérgenos ficticios",
  },
  en: {
    categories: ["Starters", "Main courses", "Desserts"],
    dishes: [
      ["Roasted vegetable flatbread", "Crisp flatbread, peppers, onions and olive oil.", "Gluten"],
      ["Vegetable rice", "Creamy rice with artichokes, mushrooms and vegetable stock.", "Celery"],
      ["Almond cake", "Almond and vanilla sponge with yogurt cream.", "Almond, egg, milk"],
    ],
    allergens: "Fictional allergens",
  },
} as const;

export function MenuDemo() {
  const [language, setLanguage] = useState<"es" | "en">("es");
  const content = menu[language];
  return (
    <div className="landing-demo">
      <div className="landing-demo-header">
        <h3>Carta de ejemplo</h3>
        <label>Idioma
          <select value={language} onChange={(event) => setLanguage(event.target.value === "en" ? "en" : "es")}>
            <option value="es">Español</option>
            <option value="en">English</option>
          </select>
        </label>
      </div>
      <p>Platos, precios y alérgenos ficticios. La carta no admite pedidos.</p>
      <div lang={language}>
        {content.dishes.map(([name, description, allergens], index) => (
          <details className="commercial-detail" key={index} open={index === 0 || undefined}>
            <summary>{content.categories[index]}</summary>
            <div className="landing-dish">
              <strong>{name}</strong><span>{["8,50 €", "14,00 €", "6,00 €"][index]}</span>
              <p>{description}</p><p>{content.allergens} · {allergens}</p>
            </div>
          </details>
        ))}
      </div>
    </div>
  );
}

const services = {
  "Masaje relajante": ["10:00", "12:30"],
  "Cuidado facial": ["11:30", "16:00"],
} as const;

export function AppointmentDemo() {
  const [service, setService] = useState<keyof typeof services>("Masaje relajante");
  const [time, setTime] = useState("");
  return (
    <div className="landing-demo">
      <h3>Agenda de ejemplo</h3>
      <p>Horarios ficticios. La demostración no envía citas ni solicita datos personales.</p>
      <label>Servicio
        <select value={service} onChange={(event) => {
          setService(event.target.value === "Cuidado facial" ? "Cuidado facial" : "Masaje relajante");
          setTime("");
        }}>
          {Object.keys(services).map((name) => <option key={name}>{name}</option>)}
        </select>
      </label>
      <fieldset>
        <legend>Horario de ejemplo</legend>
        <div className="landing-demo-slots">
          {services[service].map((slot) => (
            <button type="button" className="text-link" key={slot} aria-pressed={time === slot} onClick={() => setTime(slot)}>{slot}</button>
          ))}
        </div>
      </fieldset>
      <p role="status">{time && `Vista previa · ${service} a las ${time}. No se ha reservado ninguna cita.`}</p>
    </div>
  );
}

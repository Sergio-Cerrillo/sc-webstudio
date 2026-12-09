export type Proposal = {
  slug: string
  name: string
  category: string
  description: string
  cover: string
}

export const proposals: Proposal[] = [
  {
    slug: "renfe",
    name: "Renfe · España en movimiento",
    category: "Landing conceptual · Viajes",
    description: "Un viaje cinematográfico en tren por España, con destinos, paisajes y animaciones al ritmo del scroll.",
    cover: "/propuestas/renfe/ave-cinematic.png",
  },
  {
    slug: "mercadona",
    name: "Mercadona · Lo bueno de cada día",
    category: "Landing conceptual · Alimentación",
    description: "Una cesta que cobra vida. Vídeo y grandes titulares al ritmo del scroll en una experiencia puramente visual.",
    cover: "/propuestas/mercadona/cesta-portada.jpg",
  },
  {
    slug: "ryanair",
    name: "Ryanair · Scroll to Fly",
    category: "Landing conceptual · Viajes",
    description: "Una experiencia visual de vuelo con animaciones y destinos europeos. Propuesta de diseño sin reservas reales.",
    cover: "/propuestas/ryanair/flight-sky.png",
  },
  {
    slug: "padel-la-porciuncula",
    name: "Pádel Indoor La Porciúncula",
    category: "Web y plataforma de gestión · Deporte",
    description: "La web del club de pádel y tenis de Mallorca, con reservas simuladas, academia, torneos y áreas de demostración para administración, profesorado y alumnado.",
    cover: "/propuestas/padel-la-porciuncula/padel-tenis-portada.jpg",
  },
]

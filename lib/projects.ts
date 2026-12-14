import type { Offering, Sector } from "./commercial";

const statuses = {
  developed: "Proyecto desarrollado",
  inProgress: "Proyecto en desarrollo",
  concept: "Demostración conceptual",
  proposal: "Propuesta de digitalización",
  unverified: "Estado por confirmar",
} as const;

export type CaseStudy = {
  slug: string;
  title: string;
  brand: string;
  industry: string;
  status: keyof typeof statuses;
  description: string;
  challenge: string;
  solution: string;
  features: readonly string[];
  benefit: { description: string; evidence: "intended" | "verified" };
  visual?: { src: string; alt: string; width: number; height: number };
  technologies?: readonly string[];
  demoUrl?: string;
  productionUrl?: string;
  offering: Offering;
  relatedIndustry?: { sector: Sector; relation: "direct" | "transferable" };
};

export const projectStatus = statuses;

export const projects: readonly CaseStudy[] = [
  {
    slug: "catalogo-y-pedidos",
    brand: "HappyCheese",
    title: "Productos y pedidos en un solo lugar",
    industry: "Alimentación y venta directa",
    status: "developed",
    description: "Escaparate online y gestión de catálogo, tiendas y pedidos para un negocio de alimentación.",
    challenge: "Presentar el catálogo al público y organizar precios, disponibilidad por tienda, pedidos y cobros desde una misma operativa.",
    solution: "Una web comercial conectada a un panel que reúne productos, tiendas, pedidos y pagos.",
    features: ["Catálogo con variantes y precios", "Gestión de tiendas, pedidos y pagos", "Panel de seguimiento de la actividad"],
    benefit: { description: "El equipo puede actualizar el catálogo y gestionar pedidos con la misma información.", evidence: "intended" },
    visual: { src: "/happycheese.png", width: 1122, height: 1402, alt: "Sitio de HappyCheese en un móvil junto a sus tartas" },
    offering: "digital-growth",
    relatedIndustry: { sector: "hosteleria", relation: "transferable" },
  },
  {
    slug: "gestion-de-operaciones",
    brand: "Lify",
    title: "Toda la gestión, conectada",
    industry: "Operación de máquinas expendedoras",
    status: "developed",
    description: "Gestión de máquinas, inventario, clientes y recaudaciones en un único espacio.",
    challenge: "Dar a cada operador acceso a la información que necesita para gestionar máquinas, inventario y recaudaciones.",
    solution: "Una plataforma web con accesos por perfil que reúne la gestión interna y una web que explica el servicio.",
    features: ["Control de maquinaria e inventario", "Seguimiento de recaudaciones y clientes", "Usuarios con roles y permisos"],
    benefit: { description: "Cada perfil puede consultar y gestionar su parte de la operación desde una sola plataforma.", evidence: "intended" },
    visual: { src: "/lify.png", width: 1122, height: 1402, alt: "Web de Lify en un portátil frente a una máquina expendedora" },
    offering: "digital-business",
  },
  {
    slug: "clases-y-reservas",
    brand: "Soro Boxing Club",
    title: "Clases y reservas desde el móvil",
    industry: "Deporte y academias",
    status: "developed",
    description: "Una web y un panel para gestionar las clases y reservas de un gimnasio.",
    challenge: "Facilitar que los socios consulten las clases disponibles y que el equipo pueda coordinar horarios y reservas.",
    solution: "Una web del centro con reservas y una plataforma de administración para organizar su actividad.",
    features: ["Consulta de horarios", "Reservas de clases", "Administración de usuarios y actividades"],
    benefit: { description: "Los socios pueden consultar horarios y reservar, y el equipo puede organizar las clases desde el panel.", evidence: "intended" },
    visual: { src: "/soro.png", width: 1122, height: 1402, alt: "Web de Soro Boxing Club en un portátil dentro de un gimnasio de boxeo" },
    offering: "digital-business",
    relatedIndustry: { sector: "deporte", relation: "direct" },
  },
  {
    slug: "web-de-asesoria",
    brand: "ASCE",
    title: "Una presencia online renovada",
    industry: "Asesoría profesional",
    status: "developed",
    description: "Una web corporativa para presentar servicios profesionales y facilitar el contacto.",
    challenge: "Explicar a empresas y autónomos qué tipo de asesoramiento ofrece el negocio y cómo contactar.",
    solution: "Una web corporativa con páginas de servicios y una estructura pensada para navegar desde móvil y ordenador.",
    features: ["Páginas de servicios", "Modos claro y oscuro", "Base técnica para buscadores"],
    benefit: { description: "Quien visita la web puede entender la oferta y encontrar cómo contactar con la asesoría.", evidence: "intended" },
    visual: { src: "/asce.png", width: 1122, height: 1402, alt: "Web de ASCE Asesoría Integral en un monitor de escritorio" },
    offering: "digital-presence",
  },
  {
    slug: "ghost",
    title: "Ghost · Acceso a la plataforma",
    brand: "Ghost",
    industry: "Producto digital",
    status: "unverified",
    description: "Pantalla de acceso a Ghost, un producto digital dirigido a traders.",
    challenge: "Presentar la propuesta del producto y orientar al usuario hacia el inicio de sesión.",
    solution: "Una composición oscura que combina el mensaje de bienvenida con el formulario de acceso.",
    features: ["Pantalla de bienvenida", "Formulario de acceso"],
    benefit: { description: "La interfaz reúne la presentación del producto y el punto de entrada en una sola pantalla.", evidence: "intended" },
    visual: { src: "/ghost.jpg", width: 1600, height: 1600, alt: "Monitor con la pantalla de bienvenida y el formulario de acceso de Ghost" },
    offering: "digital-business",
  },
  {
    slug: "germans",
    title: "Construccions Germans Moya · Presencia digital",
    brand: "Germans",
    industry: "Construcción y arquitectura",
    status: "developed",
    description: "Web para presentar la actividad y los proyectos de Construccions Germans Moya.",
    challenge: "Dar protagonismo al trabajo de la empresa y facilitar que sus visitantes conozcan lo que ofrece.",
    solution: "Una portada centrada en fotografía de arquitectura y en la presentación visual de la empresa.",
    features: ["Portada editorial", "Presentación visual de la empresa"],
    benefit: { description: "La empresa puede mostrar su trabajo desde una presencia digital propia.", evidence: "intended" },
    visual: { src: "/germans.jpg", width: 1600, height: 1201, alt: "Portada de Construccions Germans Moya en un monitor y un portátil" },
    offering: "digital-presence",
  },
];

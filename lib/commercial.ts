export const objectives = {
  presencia: "Mejorar mi presencia digital",
  ventas: "Gestionar reservas, pedidos o ventas online",
  procesos: "Digitalizar la gestión de mi negocio",
} as const;

export const sectors = {
  hosteleria: "Hostelería y restauración",
  bienestar: "Estética, salud y bienestar",
  deporte: "Deporte y academias",
} as const;

export const diagnosisSectors = { ...sectors, otro: "Otro sector" };

export type Objective = keyof typeof objectives;
export type Sector = keyof typeof sectors;

export const diagnosisObjectives = {
  ...objectives,
  captacion: "Atraer más clientes",
  personalizado: "Desarrollar una idea personalizada",
};

export type DiagnosisContext = { objective?: keyof typeof diagnosisObjectives; sector?: Sector };

export function diagnosisHref({ objective, sector }: DiagnosisContext) {
  const params = new URLSearchParams();
  if (objective) params.set("objetivo", objective);
  if (sector) params.set("sector", sector);
  const query = params.toString();
  return query ? `/?${query}#diagnostico` : "/#diagnostico";
}

export function readDiagnosisContext(params: Pick<URLSearchParams, "get">): DiagnosisContext {
  const objective = params.get("objetivo");
  const sector = params.get("sector");
  return {
    objective: objective && Object.hasOwn(diagnosisObjectives, objective) ? objective as keyof typeof diagnosisObjectives : undefined,
    sector: sector && Object.hasOwn(sectors, sector) ? sector as Sector : undefined,
  };
}

export const offerings = {
  "digital-presence": {
    name: "Digital Presence",
    title: "Que tu imagen digital esté a la altura de tu negocio.",
    challenge: "Tu negocio ofrece un buen producto o servicio, pero su presencia digital se queda atrás.",
    solution: "Una web a medida que comunica qué haces, cómo trabajas y por qué deberían elegirte.",
    deliverables: "Diseño web exclusivo, experiencias visuales inmersivas, páginas de productos y servicios, adaptación a móvil, SEO local y contacto directo. Si necesitas actualizar contenidos, podemos incorporar un editor.",
    benefit: "Una presencia profesional que transmite confianza y facilita que nuevos clientes descubran tu negocio.",
    objective: "presencia",
    action: "Mejorar mi presencia digital",
  },
  "digital-growth": {
    name: "Digital Growth",
    title: "Tu web también puede ser tu mejor canal comercial.",
    challenge: "Para recibir reservas, pedidos o ventas dependes de llamadas, mensajes y plataformas externas.",
    solution: "Una plataforma propia donde tus clientes puedan consultar, reservar, comprar y pagar según lo que necesites.",
    deliverables: "Web a medida, carta interactiva, catálogo, citas y reservas online, pedidos para llevar, tienda, pagos y panel de administración.",
    benefit: "Un canal comercial propio disponible las 24 horas, con mayor autonomía y menos dependencia de intermediarios.",
    objective: "ventas",
    action: "Impulsar mi negocio",
  },
  "digital-business": {
    name: "Digital Business",
    title: "Dedica menos tiempo a gestionar y más tiempo a crecer.",
    challenge: "La información está repartida entre varias herramientas y tu equipo repite gestiones a mano.",
    solution: "Una plataforma centralizada que refleja los procesos, responsabilidades y horarios de tu negocio.",
    deliverables: "Software a medida para clientes y empleados, reservas, cuotas y pagos. Puede incorporar automatizaciones, áreas privadas, roles, permisos e informes de actividad.",
    benefit: "Menos trabajo manual y una visión más clara de cómo funciona tu negocio.",
    objective: "procesos",
    action: "Digitalizar mi negocio",
  },
} as const;

export type Offering = keyof typeof offerings;

type Industry = {
  title: string;
  description: string;
  challenges: string;
  solution: string;
  deliverables: string;
  benefits: string;
  offering: Offering;
  action: string;
  metadataTitle: string;
};

export const industries: Record<Sector, Industry> = {
  hosteleria: {
    title: "Tu restaurante, abierto digitalmente las 24 horas.",
    description: "Facilita que tus clientes descubran tu gastronomía, consulten tu carta, reserven una mesa o hagan un pedido directamente desde tu web.",
    challenges: "Una carta en PDF cuesta de mantener al día. Las reservas por teléfono, los pedidos en plataformas externas y las consultas de clientes internacionales multiplican las gestiones.",
    solution: "Una web propia conecta la carta con las reservas y los pedidos. Si ya usas un sistema de reservas, estudiamos su compatibilidad antes de plantear la integración.",
    deliverables: "Carta interactiva en varios idiomas, gestión de alérgenos, reservas de mesa, pedidos para llevar y un panel para actualizar platos y precios.",
    benefits: "Facilita las reservas directas, mejora la experiencia de los comensales y permite que tu equipo mantenga la carta actualizada.",
    offering: "digital-growth",
    action: "Digitalizar mi restaurante",
    metadataTitle: "Web, cartas digitales y reservas para restaurantes en Mallorca",
  },
  bienestar: {
    title: "Tu agenda organizada. Tus clientes, a un clic.",
    description: "Simplifica la gestión de citas, presenta tus servicios y ofrece a tus clientes una experiencia digital profesional.",
    challenges: "Cuando las citas llegan por WhatsApp, cuesta coordinar horarios, gestionar cambios y llevar al día los bonos de cada cliente.",
    solution: "Una web con catálogo y agenda permite reservar según el servicio y la disponibilidad de cada profesional.",
    deliverables: "Catálogo de tratamientos y servicios, citas online, agendas por profesional, recordatorios, bonos y un panel privado de gestión de citas.",
    benefits: "Facilita la reserva y la fidelización, ayuda a reorganizar citas y reduce el tiempo que dedicas a coordinar horarios.",
    offering: "digital-growth",
    action: "Digitalizar mi centro",
    metadataTitle: "Web y gestión de citas para centros de bienestar en Mallorca",
  },
  deporte: {
    title: "Tú diriges el centro. Nosotros digitalizamos su gestión.",
    description: "Centraliza alumnos, profesores, clases, cuotas, reservas y actividades en una plataforma adaptada a tu centro deportivo.",
    challenges: "Las hojas de cálculo, los mensajes y el seguimiento manual de cuotas complican la coordinación de clases, instalaciones e inscripciones.",
    solution: "Una plataforma reúne la web del centro y la gestión diaria, con accesos según las tareas de cada persona.",
    deliverables: "Gestión de alumnos y entrenadores, horarios, reservas, cuotas, torneos, inscripciones online, áreas privadas y panel de administración.",
    benefits: "Centraliza la actividad, facilita inscripciones y pagos y simplifica las gestiones de tu equipo, tus socios y tus alumnos.",
    offering: "digital-business",
    action: "Digitalizar mi centro deportivo",
    metadataTitle: "Software para centros deportivos y academias en Mallorca",
  },
};

export const methodology = [
  ["Entendemos tu negocio", "Revisamos cómo trabajas, qué quieres conseguir y dónde hay margen de mejora."],
  ["Diseñamos la solución", "Acordamos contigo el alcance y damos forma a la propuesta visual y funcional."],
  ["La hacemos realidad", "Desarrollamos y probamos el proyecto con atención al diseño, el rendimiento y la facilidad de uso."],
  ["Evolucionamos contigo", "Te acompañamos en el lanzamiento y valoramos opciones de mantenimiento y evolución."],
];

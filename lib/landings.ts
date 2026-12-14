import { industries } from "./commercial";
import type { LandingPath } from "./landing-context";
import { services } from "./studio";

type Entry = readonly [title: string, text: string];
type Landing = {
  navTitle: string;
  metadata: Entry;
  eyebrow: string;
  h1: string;
  headline?: string;
  intro: string;
  cta: string;
  approach: string;
  problems: readonly Entry[];
  offer: string;
  deliverables: readonly Entry[];
  distinction: string;
  closing: Entry;
  faq: readonly Entry[];
  cases: readonly { slug: string; relevance?: string }[];
  related: readonly LandingPath[];
  demo?: "menu" | "appointment";
};

const restaurant = industries.hosteleria;
const wellness = industries.bienestar;
const sport = industries.deporte;

export const landings = {
  "/diseno-web-mallorca": {
    navTitle: "Diseño web en Mallorca",
    metadata: [
      "Diseño Web en Mallorca | Webs a Medida — SC WebStudio",
      "Diseño web profesional en Mallorca. Creamos páginas web exclusivas, cartas digitales, sistemas de reservas y soluciones a medida para tu negocio.",
    ],
    eyebrow: "Diseño web a medida · Mallorca",
    h1: "Diseño web en Mallorca para negocios que quieren destacar.",
    intro: "Creamos páginas web exclusivas y soluciones digitales que reflejan la calidad de tu negocio, facilitan el contacto con tus clientes y abren nuevas oportunidades comerciales.",
    cta: "Solicita tu propuesta personalizada",
    approach: "Tu negocio merece algo más que una página web.",
    problems: [
      ["Todavía no tienes web", "Creamos un espacio propio que reúne tus servicios, horarios y formas de contacto."],
      ["Tu web ya no refleja lo que ofreces", "Replanteamos el diseño y los contenidos para que expliquen el negocio de hoy."],
      ["Cuesta encontrar información", "Ordenamos los contenidos y los accesos según las preguntas reales de tus clientes."],
      ["Dependes de redes o plataformas externas", "Tu web reúne tu oferta y facilita el contacto desde un canal propio."],
      ["Quieres recibir más reservas, pedidos o consultas directas", "Diseñamos un recorrido claro e integramos la herramienta adecuada cuando aporta valor."],
      ["Necesitas diferenciarte", "Trasladamos tu identidad al diseño, la dirección visual y las interacciones."],
    ],
    offer: "Una web diseñada para trabajar para tu negocio.",
    deliverables: [
      ["Identidad y diseño exclusivo", "Una composición a medida, con experiencias inmersivas cuando ayudan a explicar el producto."],
      ["Móvil, rendimiento y SEO", "Una web adaptada a cada pantalla, con imágenes optimizadas, contenidos estructurados y base técnica para buscadores."],
      ["Contacto e integraciones", "Canales directos de consulta y conexiones con herramientas de reservas, pedidos o gestión cuando encajen."],
      ["Edición de contenidos", "Si el proyecto lo requiere, te damos un editor para que puedas actualizar la información acordada."],
    ],
    distinction: "Combinamos diseño y desarrollo en el mismo estudio. Trabajamos contigo desde Palma de Mallorca, acordamos qué debe conseguir cada página y valoramos cómo mantenerla o ampliarla después del lanzamiento.",
    closing: ["Hagamos que tu negocio destaque.", "Cuéntanos qué necesitas y descubriremos cómo transformar tu presencia digital en una herramienta comercial adaptada a tu negocio."],
    faq: [
      ["¿Cuánto cuesta una página web en Mallorca?", "El presupuesto depende del contenido, el diseño y las funciones. Tras el diagnóstico, concretamos el alcance y las integraciones antes de presupuestar."],
      ["¿Cuánto tiempo tarda el desarrollo?", "Acordamos un calendario según las páginas, el material disponible y las revisiones necesarias."],
      ["¿Podéis renovar mi página web actual?", "Sí. Revisamos qué funciona, qué conservar y qué URLs conviene redirigir antes de cambiar la web."],
      ["¿Podré actualizar mis contenidos?", "Podemos incorporar un editor para las secciones que necesites mantener al día y definir los permisos de cada persona."],
      ["¿La web estará optimizada para Google?", "Preparamos la estructura, los metadatos, la navegación y el rendimiento. La visibilidad también depende de la competencia y del contenido."],
      ["¿Podéis integrar reservas y pedidos online?", "Sí. Revisamos la herramienta que ya utilizas y su compatibilidad o planteamos un canal propio según tu operativa."],
      ["¿Ofrecéis mantenimiento?", "Podemos acordar actualizaciones, soporte y mejoras según la herramienta y el ritmo de cambios de tu negocio."],
    ],
    cases: [{ slug: "germans" }, { slug: "catalogo-y-pedidos" }],
    related: ["/soluciones/restaurantes", "/soluciones/bienestar", "/tiendas-online-mallorca", "/software-a-medida-mallorca", "/marketing-digital-mallorca"],
  },
  "/software-a-medida-mallorca": {
    navTitle: "Software a medida",
    metadata: ["Software a medida en Mallorca | SC WebStudio", "Centraliza la gestión de tu empresa en Mallorca con software a medida, automatización, paneles e integraciones adaptados a tu operativa."],
    eyebrow: "Software empresarial · Mallorca",
    h1: "Software a medida en Mallorca para simplificar la gestión de tu empresa.",
    headline: "Menos procesos manuales. Más control sobre tu negocio.",
    intro: "Reúne clientes, tareas y datos que hoy están repartidos. Diseñamos la plataforma alrededor de cómo trabaja tu equipo.",
    cta: "Cuéntanos qué quieres automatizar",
    approach: "Empieza por la gestión que más tiempo te roba.",
    problems: [
      ["Hojas de cálculo y aplicaciones desconectadas", "Identificamos qué información se repite y cómo reunirla sin perder el contexto de cada proceso."],
      ["Tareas administrativas repetitivas", "Automatizamos pasos definidos como avisos, validaciones o consolidación de datos cuando es viable."],
      ["Horarios, turnos y responsabilidades difíciles de coordinar", "Definimos quién puede consultar, editar o aprobar y qué necesita ver para trabajar."],
    ],
    offer: "Una plataforma con las herramientas que necesitas.",
    deliverables: [
      ["CRM y paneles de gestión", "Clientes, equipo, horarios, actividad y estadísticas en un mismo entorno."],
      ["Portales y permisos", "Áreas privadas para equipo y clientes, con opciones según su función."],
      ["Automatización e integraciones", "Conectamos sistemas compatibles y definimos qué procesos pueden automatizarse, supervisarse o cambiarse más adelante."],
    ],
    distinction: "Partimos de un proceso real, acordamos qué información necesitas y probamos el recorrido con tu equipo. Puedes empezar por el área que más gestiones concentra y ampliar cuando haga falta.",
    closing: ["Cuéntanos cómo funciona tu negocio.", "Trae un ejemplo de una tarea repetitiva o de una gestión que se atasca. Lo usaremos para valorar qué solución encaja."],
    faq: [
      ["¿Hay que sustituir las herramientas actuales?", "Revisamos las conexiones disponibles y qué sistemas merece la pena conservar."],
      ["¿Se pueden migrar datos?", "El alcance depende de su formato, calidad, volumen y permisos. Validamos una muestra antes de acordar el traslado."],
      ["¿Podemos empezar por un solo proceso?", "Sí. Delimitamos una primera entrega y definimos qué conviene dejar preparado para el futuro."],
    ],
    cases: [{ slug: "gestion-de-operaciones" }, { slug: "clases-y-reservas" }],
    related: ["/digitalizacion-empresas-mallorca", "/desarrollo-apps-mallorca", "/soluciones/deporte"],
  },
  "/desarrollo-apps-mallorca": {
    navTitle: "Desarrollo de aplicaciones",
    metadata: ["Desarrollo de aplicaciones a medida en Mallorca | SC WebStudio", "Diseño y desarrollo de aplicaciones en Mallorca para clientes, socios y equipos. Define una primera versión adaptada al uso real."],
    eyebrow: "Producto digital · Mallorca",
    h1: "Desarrollo de aplicaciones a medida en Mallorca.",
    headline: "Convierte tu idea en una experiencia digital.",
    intro: "Da a tus clientes, socios o equipo un lugar desde el que reservar, gestionar un servicio o acceder a información sin depender de mensajes dispersos.",
    cta: "Explorar mi idea de aplicación",
    approach: "Define primero lo que las personas necesitan hacer.",
    problems: [
      ["Tienes una idea con demasiadas funciones", "Identificamos quién la usará y diseñamos una primera versión que resuelva la tarea principal."],
      ["Los socios dependen de llamadas para cada gestión", "Podemos reunir reservas, membresías y avisos en un recorrido pensado para móvil."],
      ["Tu equipo salta de una herramienta a otra", "Planteamos qué datos y tareas necesita cada persona en una aplicación interna."],
    ],
    offer: "De un recorrido claro a un producto que se puede probar.",
    deliverables: [
      ["Definición y prototipo", "Modelamos pantallas y recorridos para comprobar cómo se entiende y se usa la propuesta."],
      ["Desarrollo de la primera versión", "Incorporamos las funciones acordadas, como reservas, cuentas, áreas privadas o registros de actividad."],
      ["Pruebas y evolución", "Probamos los flujos principales, decidimos el formato de entrega y planificamos qué medir para la siguiente versión."],
    ],
    distinction: "En Mallorca podemos trabajar contigo desde la idea hasta la prueba del producto. Decidimos el formato y la compatibilidad caso por caso, a partir de las personas que lo usarán y de lo que necesitan hacer.",
    closing: ["Demos forma a tu idea.", "Cuéntanos a quién va dirigida y qué acción debería poder completar. Con ese ejemplo podemos acotar una primera versión."],
    faq: [
      ["¿Qué diferencia hay entre una web y una aplicación?", "El formato depende de las funciones, la frecuencia de uso y cómo accede la gente. Revisamos esas condiciones antes de decidir."],
      ["¿Podemos probar el diseño antes de desarrollarlo?", "Sí. Podemos preparar un prototipo de los recorridos clave para validar la idea contigo."],
    ],
    cases: [{ slug: "clases-y-reservas", relevance: "Referencia de aplicación web para gestionar reservas desde el móvil." }],
    related: ["/software-a-medida-mallorca", "/diseno-web-mallorca", "/soluciones/deporte"],
  },
  "/marketing-digital-mallorca": {
    navTitle: "Marketing digital",
    metadata: ["Marketing digital en Mallorca | SC WebStudio", "Contenido, redes sociales y publicidad digital en Mallorca. Conecta tus campañas con una web que facilite el siguiente paso de tus clientes."],
    eyebrow: "Visibilidad y comunicación · Mallorca",
    h1: "Marketing digital en Mallorca para negocios que quieren crecer.",
    headline: "No basta con estar online. Hay que hacerse visible.",
    intro: "Alineamos lo que cuentas en redes, lo que anuncias y lo que encuentra cada persona al llegar a tu web.",
    cta: "Potenciar mi visibilidad",
    approach: "Haz que cada canal tenga una función.",
    problems: [
      ["Publicas sin un plan", "Definimos qué decir, a quién y con qué formatos según la oferta y los recursos de tu negocio."],
      ["Una campaña lleva a una web sin siguiente paso", "Preparamos páginas y recorridos coherentes con el anuncio, con contacto, reserva o consulta accesibles."],
      ["Cuesta saber qué merece más presupuesto", "Acordamos qué datos observar y preparamos informes para valorar qué ajustar."],
    ],
    offer: "Un plan que conecta contenido, campañas y web.",
    deliverables: [
      ["Contenido y redes sociales", "Comunicación de marca, planificación editorial, creación de piezas y gestión de los canales acordados."],
      ["Publicidad digital", "Preparación y gestión de campañas según el objetivo. La inversión en medios se acuerda por separado de la gestión."],
      ["Seguimiento e informes", "Revisión de rendimiento con los datos disponibles y propuestas de mejora para contenidos, anuncios y landings."],
    ],
    distinction: "El diseño, el contenido y la captación se planifican juntos desde Mallorca. Acordamos acciones y métricas que puedas entender y revisar.",
    closing: ["Decidamos dónde te conviene ganar visibilidad.", "Cuéntanos qué quieres promocionar, a quién te diriges y qué canales utilizas ahora."],
    faq: [
      ["¿La inversión publicitaria está incluida en la gestión?", "El presupuesto de anuncios y el trabajo de estrategia, creación o gestión se plantean por separado."],
      ["¿Podéis trabajar sobre mi web actual?", "Sí. Revisamos el recorrido hacia el contacto y proponemos cambios cuando hay obstáculos o falta información."],
    ],
    cases: [{ slug: "web-de-asesoria", relevance: "Ejemplo de web que estructura servicios y contacto. La ficha documenta el trabajo web." }],
    related: ["/diseno-web-mallorca", "/seo-mallorca", "/tiendas-online-mallorca"],
  },
  "/soluciones/restaurantes": {
    navTitle: "Restaurantes",
    metadata: ["Diseño web para restaurantes en Mallorca | SC WebStudio", "Web a medida para restaurantes en Mallorca con carta digital, reservas de mesa y pedidos directos. Actualiza platos e idiomas desde tu negocio."],
    eyebrow: "Hostelería y restauración · Mallorca",
    h1: "Diseño web y soluciones digitales para restaurantes en Mallorca.",
    headline: restaurant.title,
    intro: restaurant.description,
    cta: restaurant.action,
    approach: "De la primera consulta a la mesa.",
    problems: [
      ["La carta en PDF se queda desactualizada", "Publica platos, precios e información de alérgenos en una carta que tu equipo pueda actualizar."],
      ["Las consultas llegan en medio del servicio", "La web reúne horarios, ubicación, idiomas y el acceso a reservas o pedidos para llevar."],
      ["Las plataformas externas son la única opción", "Ofrece una vía directa. Si ya tienes un motor de reservas, estudiamos si permite integrarse."],
    ],
    offer: "Carta, reservas y pedidos en la misma experiencia.",
    deliverables: [
      ["Una web que presenta tu cocina", "Muestra la propuesta gastronómica, el ambiente y la información práctica con un diseño pensado para móvil."],
      ["Carta digital multilingüe", "Organiza categorías, platos e información de alérgenos y decide quién puede actualizarlos."],
      ["Reservas y pedidos directos", "Integramos un sistema compatible o diseñamos un flujo según mesas, horarios y capacidad del local."],
    ],
    distinction: restaurant.benefits,
    closing: ["Lleva la experiencia de tu restaurante a la web.", "Revisaremos cómo gestionas la carta y las reservas y qué merece la pena conectar primero."],
    faq: [
      ["¿Puedo conservar mi sistema de reservas?", "Valoramos sus opciones de integración y cómo quedaría el recorrido para tus clientes."],
      ["¿Quién actualiza los alérgenos?", "El sistema puede facilitar su edición, pero tu equipo debe mantener la información de cada plato actualizada."],
    ],
    cases: [{ slug: "catalogo-y-pedidos", relevance: "Ejemplo de un negocio de alimentación con catálogo y pedidos. El enfoque es aplicable a la restauración." }],
    related: ["/diseno-web-mallorca", "/tiendas-online-mallorca"],
    demo: "menu",
  },
  "/soluciones/bienestar": {
    navTitle: "Estética, fisioterapia y bienestar",
    metadata: ["Web y gestión de citas para centros de bienestar en Mallorca | SC WebStudio", "Presenta tratamientos, coordina agendas de profesionales y facilita citas online en tu centro de estética, fisioterapia o bienestar en Mallorca."],
    eyebrow: "Estética, fisioterapia y bienestar · Mallorca",
    h1: "Soluciones digitales para centros de estética, fisioterapia y bienestar.",
    headline: wellness.title,
    intro: wellness.description,
    cta: wellness.action,
    approach: "Organiza las citas desde un solo lugar.",
    problems: [
      ["El equipo coordina citas por mensajes", "Publica los servicios y la disponibilidad que quieras reservar online."],
      ["Cambios y cancelaciones complican la agenda", "Organiza horarios por profesional y define recordatorios y reglas de cambio."],
      ["Los bonos y paquetes se anotan a mano", "Reúne la gestión de citas, bonos y datos de contacto en un panel de administración."],
    ],
    offer: "De la ficha del servicio a la confirmación.",
    deliverables: [
      ["Web y catálogo", "Presenta tus servicios, duración y profesionales para que reservar sea sencillo."],
      ["Agenda online", "Coordina disponibilidad, citas y recordatorios según las reglas de tu centro."],
      ["Panel de gestión", "Administra bonos, membresías y datos de contacto para la operativa comercial."],
    ],
    distinction: wellness.benefits,
    closing: ["Una agenda adaptada a tu centro.", "Cuéntanos cuántas personas atienden citas y qué gestiones os ocupan más tiempo."],
    faq: [
      ["¿Se pueden definir horarios por profesional?", "Sí. Podemos plantear jornadas, servicios, duración y pausas para cada agenda."],
      ["¿Puedo conservar mi herramienta actual?", "Estudiamos si permite conexión y qué datos comerciales hacen falta para el flujo de citas."],
    ],
    cases: [{ slug: "clases-y-reservas", relevance: "Un caso de reservas deportivas que muestra cómo reunir horarios y disponibilidad en una misma experiencia." }],
    related: ["/diseno-web-mallorca", "/desarrollo-apps-mallorca", "/software-a-medida-mallorca"],
    demo: "appointment",
  },
  "/soluciones/deporte": {
    navTitle: "Clubes deportivos y academias",
    metadata: ["Plataformas para clubes deportivos y academias en Mallorca | SC WebStudio", "Gestiona clases, alumnos, entrenadores, reservas, torneos y cuotas en una plataforma a medida para tu centro deportivo en Mallorca."],
    eyebrow: "Deporte y academias · Mallorca",
    h1: "Plataformas digitales para clubes deportivos y academias.",
    headline: sport.title,
    intro: sport.description,
    cta: sport.action,
    approach: "Menos gestiones entre clase y clase.",
    problems: [
      ["Horarios y alumnos en varias hojas", "Conecta los grupos, las plazas y la asignación de entrenadores en un calendario compartido."],
      ["Inscripciones y cuotas dispersas", "Concentra altas, torneos, pagos y seguimiento de socios en el mismo circuito."],
      ["Reservar una pista requiere varios mensajes", "Organiza las franjas disponibles y permite reservar desde la web según las reglas del centro."],
    ],
    offer: "Una web para el socio y un panel para el equipo.",
    deliverables: [
      ["Web del centro y altas online", "Presenta clases, instalaciones y torneos, con inscripciones y reserva de espacios."],
      ["Gestión de academia", "Agrupa alumnos y entrenadores y consulta horarios, plazas y cuotas."],
      ["Accesos privados", "Cada perfil consulta sus clases, reservas o tareas según sus permisos."],
    ],
    distinction: sport.benefits,
    closing: ["Organiza el centro desde un solo lugar.", "Revisamos cómo coordinas los grupos, las reservas y las cuotas para decidir qué proceso conviene unificar primero."],
    faq: [
      ["¿Podemos separar la gestión de profesores y socios?", "Sí. Podemos diseñar accesos distintos y acordar qué información ve y edita cada perfil."],
      ["¿Se pueden organizar torneos e inscripciones?", "Valoramos los formatos, categorías, plazas y pagos de tus actividades antes de definir la solución."],
    ],
    cases: [{ slug: "clases-y-reservas" }],
    related: ["/software-a-medida-mallorca", "/desarrollo-apps-mallorca", "/digitalizacion-empresas-mallorca"],
  },
} as const satisfies Partial<Record<LandingPath, Landing>>;

export const landingPaths = Object.keys(landings) as (keyof typeof landings)[];
export function findLanding(path: string): (Landing & { path: keyof typeof landings }) | undefined {
  if (!Object.hasOwn(landings, path)) return undefined;
  const known = path as keyof typeof landings;
  return { path: known, ...landings[known] };
}

export const commercialServices = [
  ...Object.entries(landings).filter(([path]) => !path.startsWith("/soluciones/")).map(([path, landing]) => ({
    slug: path.slice(1), title: landing.navTitle, description: landing.intro,
  })),
  ...services,
];

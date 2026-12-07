# Animaciones: inventario y adaptación

## Encontradas
- Hero activo: Framer Motion, entradas con opacity/y/blur y ease [0.22,1,0.36,1]; palabra con AnimatePresence cada 2400ms; muelles de rotación y desplazamiento del logotipo según mouse; fade al hacer scroll.
- FloatingTechCarousel: repetición horizontal infinita en dos direcciones y hover de etiquetas.
- Home: wrapper de cada sección con opacity:0, y:36, blur:10 y scale:.985, activado por viewport.
- Servicios/contacto: stagger, listeners de scroll/resize y progresión de opacity/y/scale.
- Ventajas: entradas laterales y desaparición por scroll.
- Portfolio: entradas escalonadas, zoom de imágenes y apertura modal Radix.
- RotatingCard: useMotionValue/useSpring para rotación X/Y y aumento de escala en hover.
- Header: entrada vertical, cambio de superficie al desplazar y menú móvil con opacity/y.
- Footer: desplazamiento de enlaces al hover; scroll suave global.
- Otros módulos: hero-section.tsx, HeroCanvas y shaders/partículas WebGL existen pero no estaban montados en la home activa. Se conservan sus archivos, sin activar una escena nueva. No se encontró cursor personalizado ni transición entre páginas comercial activa.

## Conservadas y adaptadas
Se conserva Framer Motion. El hero reutiliza muelles y respuesta al puntero para el eslogan centrado; el rango se limita a ±2 grados y se aplica solo al mouse. El texto usa entradas escalonadas con el mismo easing y blur, sin ocultar el HTML inicial. Se conserva fade por scroll y el indicador vertical animado. La adaptación del logotipo grande a texto responde al requisito expreso de primera pantalla minimalista.

Reveal conserva las entradas al viewport y su curva/duración, ejecutando keyframes solo una vez cuando entra el bloque. El HTML empieza visible. Servicios y ventajas conservan RotatingCard; el portfolio conserva apertura Radix, zoom y entradas escalonadas. Contacto conserva parallax y scale por scroll en escritorio, con opacity mínima .7 y scale mínima .98 para mantener legibilidad.

Las desapariciones completas de contenido por salir del viewport y los wrappers invisibles en SSR se sustituyen por mejoras progresivas por accesibilidad y renderizado. Se retiran listeners redundantes de servicios/ventajas. La entrada del header ya no necesita ocultarlo en servidor.

RotatingWord y FloatingTechCarousel se conservan en un bloque técnico secundario en la sección local. El carrusel solo se monta si se abre el detalle; añade pausa y una lista accesible sin repeticiones. La palabra rotatoria no provoca anuncios periódicos del lector y tiene una alternativa de texto estática. La preferencia de movimiento reducido detiene su intervalo.

## Movimiento reducido
useReducedMotion en hero, Reveal, tarjetas, palabra, carrusel, contacto y hover del footer. CSS elimina transiciones/transformaciones del contenido comercial y desactiva scroll suave. Diálogos incorporan motion-reduce:animate-none. Las tarjetas evitan cálculo de posición con puntero grueso o sin hover. El carrusel puede pausarse además de respetar la preferencia del sistema.

## Verificación y límites
Build y TypeScript verifican la composición. La suite HTTP comprueba contenido visible sin opacity:0 en el main y eslogan anterior al H1. El menú cerrado puede permanecer invisible de forma intencionada. Pendiente inspección visual de estados inicial/final, muelles, foco de diálogos, teclado, Safari móvil y diferentes tamaños. No hay capturas comparativas por indisponibilidad del navegador.

# Rediseño de SC WebStudio

## Dirección y decisiones
Evolución del proyecto Next existente, sin cambio de framework ni familia tipográfica. Negro y blanco con grises neutros y rojo reservado a pequeños indicadores y estados de interacción. Se mantiene el selector de tema; el hero es negro con texto blanco en ambos temas.

La versión montada al inicio tenía un hero SaaS con párrafo, llamadas a la acción, logotipo grande y carrusel. Se adapta a la composición solicitada: tres líneas centradas con el texto exacto «Imagine It. Experience It. Digitalize It.», altura mínima 100svh y enlace discreto para continuar. El logotipo original permanece en navegación y pie. Los muelles y las entradas de texto se reutilizan; los detalles técnicos y la palabra rotatoria pasan a información secundaria después de la sección local.

## Composición
1. Navegación con logotipo original, acceso privado, temas y menú móvil.
2. Hero de identidad.
3. Introducción con el único H1 comercial visible, inmediatamente después del hero.
4. Servicios numerados con líneas divisorias y enlaces rastreables.
5. Nueve proyectos existentes, imagen destacada grande y selección en dos columnas.
6. Motivos para elegir el estudio, centrados en necesidades del negocio.
7. Mallorca, con ejemplos de necesidades de pequeños negocios.
8. Preguntas frecuentes nativas.
9. Contacto y footer con servicios y datos coherentes.

No se publican testimonios, precios, plazos, dirección física ni cifras de resultados. No se inventa una metodología comercial cerrada: las páginas explican cómo concretar una necesidad y preparar la propuesta. No se añade un blog vacío. Las experiencias personales y los textos de acceso privado no se reescriben como contenido comercial.

## Tipografía y responsive
Space Grotesk conservada mediante next/font. Hero: clamp(40px, 8.5vw, 152px), adaptado a 10.5vw en móvil. H1: aproximadamente 42–112px; H2: 35–88px. Textos destacados: 18–24px y descripciones con interlineado 1.6–1.8. Ancho de contenido máximo 1280px, márgenes móviles de 20px. Servicios pasan a una columna editorial; portfolio a una columna por debajo de 768px. Rejillas con minmax(0,1fr). Paisaje de poca altura permite scroll en el hero, sin cortar el eslogan. Los diálogos tienen límite de altura y scroll propio.

Se diseñan reglas fluidas para 320–1920px. La comprobación visual en esos tamaños queda pendiente por indisponibilidad del host del navegador; no se afirma haberla superado.

## Accesibilidad y contacto
Contenido comercial presente y visible en HTML prerenderizado; las apariciones son mejoras posteriores. Enlace de salto, encabezados descriptivos, foco visible rojo, labels y autocompletado, botones semánticos en portfolio y diálogos Radix con restauración de foco. Menú móvil con controles relacionados, estado expandido, Escape y foco devuelto al botón. Contenido de FAQ mediante details/summary. Movimiento reducido detiene las animaciones de la experiencia comercial.

Se conserva mailto: no existe backend de envío. Se explica que se prepara un borrador y que el usuario debe enviarlo desde su correo. Los datos se codifican para evitar inyectar parámetros en el enlace. Hay límites de longitud, validación nativa, estado informativo y contactos directos. El botón permanece deshabilitado hasta hidratar, evitando una navegación GET con datos personales si falla JavaScript. No hay costes ni credenciales nuevas, captchas ni rastreadores añadidos. No se envían mensajes reales durante las pruebas.

## Pendientes de negocio
Confirmar con la empresa la clasificación y autorización pública de cada proyecto y disponer de imágenes adicionales antes de ampliar casos de estudio. Preparar aviso legal y política de privacidad con razón social y datos aprobados; no se han inventado. Un envío desde servidor, analítica o nuevos idiomas requieren definir su alcance e integraciones.

## Refinamiento editorial posterior

A petición del usuario, se reduce la escala general: H1 comercial hasta 76px (58px en servicios), H2 hasta 56px, texto principal 16–18px y descripciones contenidas. El hero de marca mantiene su composición.

Se añade EditorialBackdrop: palabras decorativas de gran formato en segundo plano, aria-hidden y sin interacción. Los H1/H2 reales permanecen separados, legibles, dentro del flujo normal e indexables. La introducción, los servicios y la sección local de la home ganan capas y composición asimétrica. El portfolio alterna alturas de inicio en escritorio.

Las seis landings incorporan un encabezado con palabra de fondo propia, contenido en primer plano e imagen real de un proyecto existente. El marco de imagen presenta una inclinación leve que desaparece al hover y con movimiento reducido. Se alternan superficies neutras y composiciones a dos columnas, funciones distribuidas en dos columnas y casos de proyecto con texto e imagen en paralelo. En móvil se apilan en orden de lectura, reduciendo solapamientos y conservando los titulares completos.

No se cambian URLs, contenido comercial, metadata, canonical, sitemap ni esquemas. Build y lint pasan (con avisos previos); suite HTTP comercial correcta: siete páginas, 19 enlaces y 28 recursos. La revisión visual sigue pendiente: el host del navegador no está disponible y el acceso nativo a Chrome fue denegado por la herramienta. No se declaran capturas ni pruebas visuales superadas.

## Fondo tipográfico y galería horizontal

Se eliminan fondos opacos y bordes de los bloques intro-foreground, local-foreground, landing-hero-copy y landing-case-copy. La información fluye sobre la composición, con espacio y alineación para dar jerarquía. Las palabras decorativas pasan de opacidad .055 a .11; las de cabecera de servicios pasan de contorno a relleno suave al .10. Continúan separadas de los encabezados semánticos y marcadas aria-hidden.

El portfolio pasa de rejilla a carrusel horizontal nativo con scroll-snap, sin autoplay ni dependencias nuevas. Cada diapositiva presenta una imagen grande, categoría, número, título y descripción. Se insinúa el siguiente proyecto. Hay controles anterior/siguiente, contador y progreso; se admiten desplazamiento táctil, trackpad y flechas/Home/End con foco en la galería. El teclado puede acceder a todas las fichas y abrir sus diálogos. Las nueve descripciones permanecen en HTML; sin JavaScript sigue existiendo una galería desplazable. La preferencia de movimiento reducido usa desplazamiento inmediato. Se conserva el foco Radix de las fichas, se evita la rotación 3D de tarjetas en la pista y se elimina el CSS de la rejilla anterior.

Validación mediante build/TypeScript/lint e integración HTTP; la interacción táctil y la composición visual en navegador siguen pendientes porque el acceso al navegador quedó bloqueado en la revisión anterior.

## Ajuste móvil y controles liquid glass

En pantallas de hasta 767px, las palabras decorativas pasan a ocupar una línea propia en el flujo, alineadas al margen izquierdo del contenido y con 28px de separación inferior. Se unifica el comportamiento en Estudio, Servicios, Mallorca y las cabeceras/casos de servicio, eliminando los anclajes derechos y offsets negativos. El fondo mantiene su función decorativa y los encabezados reales siguen separados. La cabecera de servicio conserva espacio superior para la navegación fija.

El header se redondea también antes de hacer scroll. Se aplican controles glass a las llamadas a la acción, accesos del header, menú móvil, envío del formulario, iconos sociales, controles del portfolio y carrusel técnico y cierre de diálogos. Las imágenes clicables del portfolio conservan su formato con esquinas redondeadas y el botón superpuesto usa cristal. El acabado usa transparencias neutras, backdrop-filter con saturación, borde y reflejo interior suaves, sin dependencias ni SVG filters. Existe una superficie más opaca cuando no se soporta backdrop-filter. Se conservan foco visible, preferencias de movimiento y áreas táctiles de al menos 44px en accesos móviles.

No se modifica la composición de los titulares de fondo de escritorio, el contenido ni los metadatos. Build/TypeScript correctos. La revisión visual en móvil real sigue pendiente; la captura aportada por el usuario se utiliza como referencia del problema.

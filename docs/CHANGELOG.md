# Cambios y validación — 7 de diciembre de 2026

## Implementado
- Hero centrado a pantalla completa con fondo negro y eslogan exacto en tres líneas; se conserva Space Grotesk y los recursos de marca.
- Home renderizada en servidor con introducción comercial después del hero, servicios editoriales, portfolio, motivos de confianza, sección local, FAQ, contacto y pie renovado.
- Copy comercial simplificado, sin métricas, clientes, precios, plazos ni promesas inventadas. Se conservan nueve proyectos documentados en el código original.
- Seis páginas de servicio con generación estática, contenido específico, ejemplo de proyecto, FAQ, breadcrumbs y enlaces relacionados. Datos centralizados en lib/studio.ts.
- Reveal accesible, adaptación de muelles/hover/scroll, movimiento reducido y controles del carrusel. Conservación de módulos de animación antiguos sin borrarlos.
- Contacto mantiene mailto, añade codificación segura, información sobre el borrador, validación nativa, límites, autocompletado y estado accesible. Evita enviar los campos por GET si no se hidrata el formulario. Footer unifica el correo .tech.
- SEO: canonical con www, metadatos únicos, Open Graph/Twitter, imagen social, JSON-LD, sitemap y robots. Personal/privado con noindex y sin canonical heredado de home, incluido administrador de cumpleaños.
- 404 de verdad para rutas desconocidas. Se evita dynamicParams:false por producir un error interno NoFallbackError en esta versión de Next aun cuando el estado era 404. La comprobación de slug con notFound mantiene la respuesta correcta.
- ESLint reproducible con configuración oficial Next. Se eliminó ignoreBuildErrors: el build valida tipos. Se mantienen como avisos dos reglas en módulos WebGL antiguos no montados; no se ocultan errores del nuevo código.
- Actualización puntual de cross-spawn 7.0.6 a 7.1.2 para corregir los avisos críticos detectados. Sin cambio de Next, React ni framework de animación. ESLint/configuración son dependencias de desarrollo; Prettier se usó temporalmente sin añadirlo al proyecto.

## Archivos
Home/layout y CSS global; componentes Hero, header, footer, servicios, proyectos, ventajas, contacto, tarjetas, palabra rotatoria y carrusel; accesibilidad de dialog; metadatos de experiencias privadas/personales; configuración de Next y scripts/lockfile. Nuevos: app/[service]/page.tsx, sitemap, imagen Open Graph, not-found, Reveal, studio-sections, studio-craft, lib/studio.ts, lib/seo.ts, lib/contact.ts, configuración ESLint, suite HTTP comercial y esta documentación.

## Comparación comprobable

| Antes | Después |
| --- | --- |
| Hero SaaS con texto técnico y botones | Eslogan exacto, negro/blanco, composición centrada |
| H1 en hero comercial | H1 local inmediatamente después del hero |
| Wrappers comerciales con opacity:0 en HTML | Main visible en el HTML servido, animación progresiva |
| Servicios en seis tarjetas pequeñas | Seis servicios con enlaces y páginas propias |
| Nueve proyectos, triggers div y títulos repetidos como claves | Nueve proyectos, botones, claves estables, imágenes responsive |
| Email .com en pie y .tech en contacto | Email .tech coherente |
| Sin sitemap/canonical/JSON-LD comercial | Siete URLs indexables y metadatos/esquemas específicos |
| Build omite errores de tipos; lint sin configurar | Tipos validados por build y ESLint ejecutable |
| Build anterior: ruta home 24 kB / first load 192 kB | Build posterior: ruta home 19.7 kB / first load 192 kB |

Los tamaños son informes del build, no métricas de rendimiento en dispositivos ni resultados Core Web Vitals. No se afirma una mejora medida de LCP/INP/CLS.

## Comprobaciones ejecutadas
- `npm run build`: producción, tipos y prerenderizado; 20 salidas en el último informe.
- `npm run typecheck`: correcto.
- `npm run lint`: sin errores; 15 avisos en módulos anteriores, principalmente dependencias de hooks, tipos flexibles y código WebGL no montado. Los nuevos componentes no generan avisos.
- `npm run test:proposals`: cuatro pruebas unitarias correctas.
- `npm run test:proposals:http`: acceso, sesión temporal, cookies, CSRF, límites, rutas privadas, optimizador y recursos públicos correctos. No se usa la clave real para las pruebas.
- `npm run test:studio`: correcto: siete páginas con títulos/descripciones/H1/canonical, JSON-LD parseable, 19 enlaces y fragmentos, 28 recursos, formulario, borrador con caracteres especiales, robots, sitemap, noindex y 404. El servidor final no registró errores.
- `git diff --check`: correcto.
- Contraste calculado de tokens sólidos: rojo sobre blanco 6.47:1, rojo sobre negro 6.77:1, gris de texto sobre blanco 7.00:1 y sobre negro 9.68:1. No equivale a certificar toda la interfaz WCAG.

La prueba HTTP detectó y permitió corregir un canonical heredado en administración y el error NoFallbackError de rutas desconocidas. La primera compilación detectó un requisito display:flex de ImageResponse, ya corregido. Una comprobación inicial de opacidad se ajustó para excluir el menú cerrado intencionadamente.

## Límites y pendientes
- El navegador integrado no está disponible. Sin capturas ni prueba visual real en 320, 375, 390, 430, 768, 1024, 1280, 1440 y 1920px. Pendientes teclado/lector de pantalla real, consola del cliente, hidratación en navegador, animaciones en ejecución y Safari móvil. HTTP y build no sustituyen estas comprobaciones.
- Sin Lighthouse, PageSpeed ni datos reales: no se inventan puntuaciones ni se certifican Core Web Vitals.
- Auditoría npm final de la instalación: 16 avisos (12 altos y 4 moderados), frente a los 17 iniciales que incluían uno crítico. Son dependencias existentes; algunos remedios propuestos implican cambios mayores de Next o Zod y otros afectan al árbol WebGL anterior. Se requiere una tarea de actualización y compatibilidad dedicada; no se ejecutó audit fix --force.
- Validación externa de esquemas y datos de Search Console/Google Business Profile pendiente. No se incorporan rastreadores ni se afirma acceso a esas cuentas.
- Datos legales/privacidad, permisos de portfolio y posibles resultados verificables deben aportarse antes de ampliar ese contenido.
- El formulario necesita una aplicación de correo; no hay servicio de envío servidor. Su apertura no garantiza entrega. No se enviaron correos reales ni se escribieron confirmaciones externas.
- No se ha desplegado, hecho push ni modificado producción. El plan de publicación y seguimiento está en SEO.md.

## Refinamiento visual posterior
- Escala tipográfica más contenida; titulares decorativos de fondo y contenido legible en primer plano.
- Home con introducción asimétrica, servicios con profundidad, sección local superpuesta y portfolio con ritmo alternado.
- Seis landings con imagen de proyecto en cabecera, palabra de fondo propia, superficies alternas, funciones a dos columnas y composición editorial del caso de proyecto.
- Nuevo componente components/editorial-backdrop.tsx; cambios en app/[service]/page.tsx, components/studio-sections.tsx, components/services-section.tsx y app/globals.css.
- Conservados metadatos, URLs y estructura SEO. Build y suite HTTP comercial correctos; lint sin errores con avisos anteriores. Revisión visual bloqueada por las herramientas de navegador/Chrome. No se despliega.

## Ajuste de información y carrusel de proyectos
- Información sobre fondo transparente, sin recuadros superpuestos; palabras de fondo más visibles.
- Portfolio horizontal con nueve proyectos, scroll-snap, controles, contador, progreso, teclado y movimiento reducido. Conservados los diálogos y el contenido comercial del portfolio en el HTML.
- Sin dependencias nuevas ni cambios de metadata/URLs. Archivos: components/projects-section.tsx y app/globals.css.
- Interacciones de navegador pendientes de revisión manual; no se atribuyen pruebas visuales ejecutadas.

## Palabras de fondo en móvil y liquid glass
- Palabras decorativas alineadas a la izquierda, con espacio reservado antes del contenido en móvil.
- Header redondeado en todos sus estados, botones y controles con acabado glass, fallback de transparencia, foco y movimiento reducido conservados.
- Cambios en app/globals.css y components/header.tsx. Sin cambios SEO ni dependencias nuevas. Build y TypeScript correctos; revisión visual real pendiente.
- Suite HTTP comercial posterior correcta: siete páginas, 19 enlaces y 28 recursos, metadatos/JSON-LD y estados 404/noindex conservados.

## Corrección del instalador de Vercel

El despliegue fallaba antes de compilar con ERR_PNPM_OUTDATED_LOCKFILE: package.json contenía @eslint/eslintrc, eslint y eslint-config-next, pero pnpm-lock.yaml aún no los incluía. Se había validado con npm sin sincronizar el lockfile que Vercel utiliza.

Se regenera pnpm-lock.yaml con pnpm 10.10.0. Las versiones de las dependencias de ejecución del lockfile anterior se conservan; se agregan las tres dependencias de desarrollo y su árbol. Framer Motion se fija en 12.40.0, la versión anterior del lockfile pnpm, evitando que latest salte a una versión mayor al resolver. package-lock.json se sincroniza también con ese specifier y README pasa a documentar pnpm.

Comprobación de consistencia ejecutada: `CI=true pnpm install --frozen-lockfile --lockfile-only --offline`, correcta. Esta comprobación valida el lockfile, no reinstala node_modules desde cero; se evita duplicar una instalación completa por el espacio local disponible. El build se ejecuta con pnpm sobre las dependencias locales. Se conserva frozen-lockfile en CI. No se modifica la configuración remota ni se publica automáticamente; los cambios deben incluirse en el siguiente despliegue.

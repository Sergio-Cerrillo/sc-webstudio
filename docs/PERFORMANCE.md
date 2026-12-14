# Auditoría técnica y rendimiento · Fase 7

## Condiciones

Se comparó el build Next de producción anterior a los cambios con el build final en el mismo equipo, Chrome 158.0.8127.108, Node 24.16.0 y pnpm 10.10.0. Se sirvieron por loopback. El análisis CDP usa un contexto nuevo por perfil, caché del navegador desactivada, una navegación por ruta, 500 ms desde `load` y tamaños de transferencia de las respuestas completadas. Los perfiles de anchura son 390 × 844 y 1440 × 900. Las 54 observaciones por versión cubren las 20 URLs del sitemap, el acceso privado, el catálogo, la entrada de Business Suite y cuatro propuestas. El catálogo y las demos se abrieron con una sesión efímera. El acceso se midió por separado sin sesión. La vista del CRM medido corresponde al estado sin integración, separado de su prueba funcional con datos sintéticos.

Lighthouse 12.8.2 usa móvil simulado predeterminado y escritorio simulado a 1440 × 900 (40 ms RTT, 10 240 kbit/s y multiplicador CPU 1). Una ejecución por URL y perfil en portada y diseño web. Las demás puntuaciones Lighthouse y su TBT están sin medir. El CSV conserva FCP, LCP, CLS, recursos, solicitudes y tipos de transferencia de Chrome en los otros perfiles. El tiempo de tareas largas de la corrida CDP es diagnóstico y tiene una ventana distinta de Lighthouse TBT. Los tiempos dependen del equipo y de la variabilidad local.

```sh
npm install --prefix /tmp/scws-audit-tools --no-audit --no-fund playwright@1.62.1 lighthouse@12.8.2 axe-core@4.14.1
pnpm build
SC_LH=1 node scripts/technical-audit.mjs /tmp/scws-audit-tools /tmp/scws-audit.json
```

El script usa Chrome instalado, inicia Next en loopback y deshabilita la conexión al CRM en la sesión de medición. Los puertos 3341 y 3342 deben estar libres. Para comparar, construir cada revisión y usar perfiles y equipo equivalentes. Las métricas son de laboratorio. No se dispone de INP ni del percentil 75 real de LCP o CLS. Las reglas de campo se evalúan por dispositivo al publicar. [Metodología de Web Vitals](https://web.dev/articles/vitals)

## Cuellos de botella y cambios

- El eslogan ocupaba el primer viewport y combinaba movimiento de entrada, seguimiento del puntero y scroll. La animación y su escala se conservan. Se detiene el bucle de la flecha fuera de pantalla y se exponen las tres líneas del eslogan como texto en inglés con semántica HTML nativa.
- El formulario público cargaba el módulo de validación del CRM por dos listas de etiquetas. Ahora comparte solo las constantes comerciales. La validación Zod permanece en servidor.
- La cabecera precargaba los dos logotipos del tema y montaba el selector desplazando navegación al hidratar. Ahora el navegador solicita el recurso visible sin precargas simultáneas y se reserva el espacio del selector. Ambas variantes originales siguen disponibles.
- Pádel descargaba los tres vídeos de scroll al abrir. Se conservan H.264, 1280 × 720, 24 fps, los fotogramas y los pósteres. Se difiere la descarga por cercanía y movimiento permitido, y se evita programar frames en una pestaña oculta. La escena estática facilita acceso con movimiento reducido y mientras carga el vídeo. Se mantienen los vídeos principales de Renfe, Mercadona y Ryanair, que tienen un solo vídeo inicial ligado a su escena. Sus archivos pesan aproximadamente 5,6, 6,4 y 3,5 MiB. No se reencodificaron clips ni se generaron versiones móviles sin una comparación visual que justificara el cambio.
- Las capturas públicas de mayor tamaño en origen van de aproximadamente 1,1 a 2,3 MiB. Proyectos usan el optimizador Next, tamaños responsivos y carga diferida en el carrusel. El original duplicado de una captura de terceros queda fuera de `public/` y las autorizaciones de las demás capturas requieren confirmación antes de publicar. Las portadas privadas siguen usando sus URLs protegidas para evitar un caché público.
- Space Grotesk se sirve desde `/_next/static/media` y el subconjunto latino público es un solo WOFF2 de unos 24 KiB. Las cuatro declaraciones de peso comparten el recurso latino. Geist se mantiene en pádel. Los pesos y tamaños no cambian. [Licencia de Space Grotesk](https://floriankarsten.github.io/space-grotesk/)

## SEO y accesibilidad

La prueba recorre los 20 canonical, verifica alcanzabilidad desde portada, H1, títulos, descripciones, Open Graph, JSON-LD parseable, sitemap y robots, 308 en un salto, 404 y aislamiento de rutas privadas. Mantiene el ámbito Mallorca sin dirección, reseñas ni testimonios inventados. Las preguntas frecuentes siguen visibles y se conserva la política de datos estructurados de servicio y breadcrumb. La elegibilidad FAQ para resultados enriquecidos queda fuera de esta web comercial. [Google Search Central sobre FAQ](https://developers.google.com/search/blog/2023/08/howto-faq-changes)

Axe usa reglas WCAG 2 A/AA, WCAG 2.1 A/AA, WCAG 2.2 AA y buenas prácticas. Las comprobaciones de interacción cubren teclado, foco de diálogos y anclas, tema, móvil, demos, movimiento y diagnóstico. Una auditoría automatizada no certifica WCAG y no sustituye pruebas con lector de pantalla y Safari. Las medidas y comprobaciones de interacción se resumen más abajo.

## Deuda técnica

La base tenía 58 advertencias. Se eliminaron tres imports del club y se corrigió la dependencia del efecto de carga de RSVP. Quedan 54 advertencias sin exclusiones nuevas.

| Categoría | Casos | Tratamiento |
| --- | ---: | --- |
| Hooks y posibles defectos funcionales | 4 | Revisar ciclos de carga y dependencias con pruebas específicas antes de cambiar comportamientos de demos y experiencias personales. |
| Rendimiento de imágenes | 12 | El reparto directo preserva la autorización de las imágenes privadas. Cualquier cambio necesita un mecanismo de optimización autenticado. |
| Tipado y mantenibilidad | 18 | 14 usos de `any` y cuatro comentarios TypeScript en escenas o portales. Cambiar con pruebas del módulo. |
| Código sin uso | 18 | Variables, imports y componentes antiguos. Revisar por módulo y verificar que no formen parte de una variante. |
| Estilo y ergonomía React | 2 | Una prop `children` y un import CommonJS. Baja prioridad. |


## Comparativa antes y después

Los perfiles y todas las observaciones están en [performance-metrics.csv](performance-metrics.csv). Los campos vacíos significan que el dato no estuvo disponible o no se midió. FCP, LCP y TBT en esa tabla se expresan en milisegundos. Los tamaños CDP están en bytes. El caché del navegador estaba desactivado y el estado del optimizador de imágenes del servidor puede variar.

| URL | Perfil | Rend. | Acc. | Buenas prácticas | SEO | FCP (s) | LCP (s) | CLS | TBT (ms) | JS (KiB) | Total (KiB) |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| `/` | Móvil | 95 → 96 | 92 → 97 | 96 → 100 | 100 → 100 | 1,06 → 1,05 | 2,99 → 2,76 | 0,00000 → 0,00009 | 12,0 → 5,9 | 219,9 → 207,0 | 288,8 → 275,6 |
| `/diseno-web-mallorca` | Móvil | 98 → 98 | 100 → 100 | 96 → 100 | 100 → 100 | 0,91 → 0,91 | 2,47 → 2,47 | 0,00000 → 0,00009 | 6,5 → 7,2 | 223,2 → 210,4 | 290,4 → 277,4 |
| `/` | Escritorio | 100 → 100 | 92 → 97 | 96 → 100 | 100 → 100 | 0,29 → 0,29 | 0,60 → 0,59 | 0,00191 → 0,00015 | 0,0 → 0,0 | 219,9 → 207,0 | 288,8 → 275,6 |
| `/diseno-web-mallorca` | Escritorio | 100 → 100 | 100 → 100 | 96 → 100 | 100 → 100 | 0,25 → 0,25 | 0,52 → 0,47 | 0,00191 → 0,00015 | 0,0 → 0,0 | 223,2 → 210,4 | 290,4 → 277,4 |

En Pádel Indoor La Porciúncula la transferencia inicial de vídeo pasó de **11,28 MB a 2,79 MB**. El total móvil pasó de 16,36 MB a 7,83 MB. La prueba interactiva confirmó un vídeo en el primer viewport, carga de la siguiente escena al acercarse, sincronización y regreso al comienzo. Con movimiento reducido se observaron cero solicitudes de los clips de scroll en la carga inicial. El coste restante incluye pósteres y otros recursos de la demo. Las primeras vistas de portada y diseño web registraron cero bytes de vídeo.

Axe pasó de incidencias en 14 de 54 observaciones a 0 de 54. Lighthouse mantiene una observación de contraste en la portada y una comprobación de caché de navegación en las dos URLs medidas. La portada sigue por encima de 2,5 s de LCP en la simulación móvil de esta ejecución. La landing prioritaria conserva 98 de rendimiento móvil y su LCP simulado se mantiene en torno a 2,47 s. Los cambios de pocas décimas o milisegundos no aíslan variabilidad de la máquina y no permiten inferir mejoras de campo.

Las pruebas de interacción cubrieron 320, 390, 768, 1024 y 1440 px, ambos temas, teclado y foco en menú, salto, carrusel y diálogo, preservación de texto de diagnóstico, UTM, carta y agenda, y movimiento de portada y pádel. Las regresiones HTTP verificaron accesos privados, API de RSVP con Bearer y enlace compatible, 404 retirados y controles del sitio.


## Validación e implementación

- Build de producción con TypeScript y lint, cuatro unitarias de propuestas, suites HTTP pública y privada, y migraciones de retirada y RLS de Business Suite en PostgreSQL desechable.
- El fixture sintético del CRM comprobó respuesta a error, estado de envío, preservación de texto, confirmación por persistencia, atribución, acceso de propietario y denegación a terceros, pipeline, cualificación, reunión y plantillas. El formulario público conserva correo y las pruebas no enviaron mensajes.
- Código de portada y componentes compartidos: `Hero.tsx`, `header.tsx`, `projects-section.tsx`, `editorial-backdrop.tsx`, `contact-section.tsx`, `app/globals.css`, `lib/commercial.ts` y `lib/business-suite/model.ts`.
- Demos: `use-scroll-video.ts`, tres secciones de vídeo y navegación del club de pádel, además de semántica de marca en las propuestas Renfe y Mercadona.
- Seguridad: `next.config.mjs`, API, cliente y panel de RSVP. Regresiones: `scripts/studio-http.test.mjs`, `scripts/proposals-http.test.mjs` y nuevo `scripts/technical-audit.mjs`.

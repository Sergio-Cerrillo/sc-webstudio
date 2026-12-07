# SEO y plan de seguimiento

## Estrategia
La home cubre la intención principal «diseño web Mallorca». La página de páginas web amplía el alcance concreto para empresas/autónomos y preparación de un presupuesto, sin duplicar la introducción de la home. Tiendas, apps, digitalización, software a medida y SEO tienen intención y contenido propios. No se crean páginas por localidad ni sector cambiando solo palabras. El contacto y el portfolio permanecen en anclas de la home: no requieren otra URL sin contenido adicional.

Se prioriza una estructura comprensible para personas y rastreable mediante enlaces HTML. Referencias consultadas: [guía de Google Search Central](https://developers.google.com/search/docs/fundamentals/seo-starter-guide) y [contenido útil para personas](https://developers.google.com/search/docs/fundamentals/creating-helpful-content). No se prometen posiciones ni plazos de posicionamiento.

## Mapa de páginas

| URL | Intención principal | Title / H1 |
| --- | --- | --- |
| / | Diseño web Mallorca | Diseño web en Mallorca · SC WebStudio / Diseño web en Mallorca para hacer crecer tu negocio. |
| /paginas-web-para-empresas | Web profesional para empresas y autónomos, alcance y preparación | Páginas web para empresas y autónomos en Mallorca |
| /tiendas-online-mallorca | Crear una tienda online, catálogo, pedidos y compra | Creación de tiendas online en Mallorca |
| /desarrollo-apps-mallorca | Desarrollo de una idea de app | Desarrollo de aplicaciones móviles en Mallorca |
| /digitalizacion-empresas-mallorca | Reservas, organización y tareas repetitivas | Digitalización de empresas y negocios en Mallorca |
| /software-a-medida | Herramientas para procesos propios | Software a medida para empresas · SC WebStudio |
| /seo-mallorca | Mejorar la base técnica y el contenido para buscadores | SEO en Mallorca para negocios · SC WebStudio |

Los valores exactos de titles, H1 y descripciones se mantienen en lib/studio.ts, lib/seo.ts y app/layout.tsx. Cada servicio usa su descripción específica como metadescripción; cada uno incluye público, problema, funciones, preparación, ejemplo existente, preguntas frecuentes y enlaces a los demás servicios. Solo existe un H1 por página. El hero usa texto estilizado en inglés y el H1 local aparece después. No hay texto oculto para SEO.

## Técnico
- Next SSG para home y seis páginas mediante generateStaticParams; las rutas existentes dinámicas se mantienen.
- Origen canónico: https://www.scwebstudio.tech. La consulta de la web pública redirigió de sin-www a www. La uniformidad completa HTTP/HTTPS y por ruta debe revisarse en el hosting tras publicar.
- Canonical absoluto, metadataBase, Open Graph, Twitter summary_large_image e imagen 1200×630 generada localmente. Favicon usa el logotipo existente.
- Sitemap automático con siete URLs comerciales canónicas. Sin fechas lastModified artificiales ni URLs personales/privadas.
- robots referencia el sitemap, permite recursos públicos y bloquea propuestas/API. Las experiencias personales pueden rastrearse para que se lea su noindex; no se incluyen en el sitemap. Propuestas mantiene autenticación y X-Robots-Tag. Noindex no es un control de acceso.
- Se elimina canonical de home heredado en propuestas y páginas personales/admin. No se cambian URLs existentes ni se precisan redirecciones por renombrado.
- 404 con estado real y enlace útil al inicio. Slugs desconocidos no producen páginas de servicio vacías.
- JSON-LD: Organization, WebSite y WebPage en home; Service y BreadcrumbList en cada servicio, con identificador coherente del proveedor. Datos de contacto tomados de la web existente. Sin dirección inventada, coordenadas, ratings, precios ni horarios. No se añade FAQPage para intentar obtener resultados enriquecidos.
- Imágenes con sizes, lazy loading por defecto fuera del hero y dimensiones/aspect-ratio reservados. Hero tipográfico sin imágenes pesadas. Fuente original gestionada por next/font.
- Email unificado en .tech; teléfono y perfil Instagram conservados. No se incorpora un Google Business Profile no verificado.

## Validación
Suite HTTP de producción: URLs directas, un H1, títulos/descripciones únicos, canonical, Open Graph, JSON-LD parseable, enlaces y fragmentos, recursos, sitemap, robots, 404 y noindex. Se comprueba que el main no está oculto por animaciones. Esto no sustituye Rich Results Test ni Schema Markup Validator, cuya revisión externa queda pendiente. No se han medido volúmenes o dificultad de palabras clave.

## Antes de publicar
Revisión visual y de formularios en móvil/escritorio; confirmar textos, imágenes y clasificación de portfolio; resolver datos legales pendientes; revisar avisos de dependencias. Comparar URLs del hosting actual y confirmar que las siete nuevas URLs se sirven al recargar. Validar HTML, canonical, metadatos, sitemap y ausencia de noindex accidental en comerciales. No subir out/ o el index.html histórico como si fueran el nuevo build de Next. Mantener el despliegue actual del framework.

## Después de publicar
1. Verificar dominio en Search Console y enviar /sitemap.xml.
2. Inspeccionar home y servicios; revisar canonical elegido, renderizado e indexación.
3. Comprobar redirecciones HTTPS/www, códigos 404, recursos y funcionamiento de contacto en el dominio real.
4. Si páginas personales ya estuvieran indexadas, permitir leer noindex y valorar la herramienta de retirada de Search Console cuando proceda.
5. Registrar línea base de impresiones, clics, CTR, consultas y páginas indexadas; comparar por URL y dispositivo cada mes.
6. Comprobar Core Web Vitals cuando existan datos suficientes. Objetivos: LCP ≤2.5s, INP ≤200ms y CLS ≤0.1; son objetivos, no mediciones obtenidas aquí.

## Continuidad y medición
No se añaden rastreadores ni identificadores inventados. Search Console permite seguir visibilidad orgánica. Los contactos deben registrarse con el sistema del negocio y su origen cuando pueda conocerse; abrir mailto no demuestra que se haya enviado un mensaje. Analítica de clics y conversiones requiere definir herramienta y consentimiento antes de integrarla.

Publicar casos reales con permiso y resultados solo acreditados. Considerar reseñas legítimas, directorios relevantes y colaboraciones locales. Google Business Profile requiere comprobar elegibilidad y verificar datos. No se ha configurado ninguno de estos servicios externos.

Plan editorial priorizado, sin páginas vacías: qué necesita la web de un autónomo; web o tienda online; cómo preparar un presupuesto de web sin inventar precios; organizar reservas; cuándo renovar una web. Cada pieza debe responder una pregunta concreta y enlazar con el servicio correspondiente. Publicar con autoría y fecha reales. No se crean versiones multilingües incompletas: valorar catalán, inglés y alemán con traducción profesional y demanda comprobada antes de incorporar hreflang.

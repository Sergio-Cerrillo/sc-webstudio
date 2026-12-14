# SEO y plan de seguimiento

## Estrategia
La portada presenta el estudio y su propuesta comercial. `/diseno-web-mallorca` atiende a quien ya busca una web a medida y es el destino previsto para la primera campaña. Las demás landings responden a necesidades propias de producto, operación, visibilidad o sector. El diagnóstico permanece en portada y los casos tienen fichas enlazables.

Se prioriza una estructura comprensible para personas y rastreable mediante enlaces HTML. Referencias consultadas: [guía de Google Search Central](https://developers.google.com/search/docs/fundamentals/seo-starter-guide) y [contenido útil para personas](https://developers.google.com/search/docs/fundamentals/creating-helpful-content). No se prometen posiciones ni plazos de posicionamiento.

## Mapa de páginas

| URL | Intención principal | Title / H1 |
| --- | --- | --- |
| / | Presentación del estudio | Estudio de diseño web y digitalización · Mallorca |
| /diseno-web-mallorca | Diseño web a medida y contacto comercial | Diseño web en Mallorca para negocios que quieren destacar |
| /software-a-medida-mallorca | Desarrollo de herramientas de gestión | Software a medida en Mallorca para simplificar la gestión de tu empresa |
| /desarrollo-apps-mallorca | Definición, prototipo y desarrollo de producto | Desarrollo de aplicaciones a medida en Mallorca |
| /marketing-digital-mallorca | Contenidos, redes y publicidad | Marketing digital en Mallorca para negocios que quieren crecer |
| /soluciones/restaurantes | Carta digital, reservas y pedidos | Diseño web y soluciones digitales para restaurantes en Mallorca |
| /soluciones/bienestar | Agendas, servicios y citas | Soluciones digitales para centros de estética, fisioterapia y bienestar |
| /soluciones/deporte | Gestión de clubes y academias | Plataformas digitales para clubes deportivos y academias |
| /tiendas-online-mallorca | Catálogo, pedidos y compra online | Creación de tiendas online en Mallorca |
| /digitalizacion-empresas-mallorca | Revisión y priorización de procesos | Digitalización de empresas en Mallorca |
| /seo-mallorca | Visibilidad orgánica y optimización técnica | SEO en Mallorca para negocios |

Los metadatos de las siete landings y sus enlaces se definen en `lib/landings.ts`. Los servicios conservados se definen en `lib/studio.ts` y la política común de metadatos, en `lib/seo.ts`. La composición de marca en inglés se mantiene en portada, seguida de su H1 en español.

## Técnico
- Next prerenderiza la portada, diez servicios y soluciones, y nueve fichas de portfolio. Las rutas privadas y personales conservan su comportamiento.
- Origen canónico: https://www.scwebstudio.tech. La consulta de la web pública redirigió de sin-www a www. La uniformidad completa HTTP/HTTPS y por ruta debe revisarse en el hosting tras publicar.
- Canonical absoluto, metadataBase, Open Graph, Twitter summary_large_image e imagen 1200×630 generada localmente. Favicon usa el logotipo existente.
- Sitemap automático con veinte URLs canónicas. Las rutas privadas, personales y redirigidas se excluyen.
- robots referencia el sitemap, permite recursos públicos y bloquea propuestas/API. Las experiencias personales pueden rastrearse para que se lea su noindex; no se incluyen en el sitemap. Propuestas mantiene autenticación y X-Robots-Tag. Noindex no es un control de acceso.
- Propuestas y páginas personales conservan su política de noindex. Diseño web y software migran con 308 y conservación de la consulta. Véase el inventario de fase 6 en ROADMAP.md.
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

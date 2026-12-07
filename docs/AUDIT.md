# Auditoría inicial — 7 de diciembre de 2026

## Arquitectura y alcance
Next.js 15.5.29 App Router, React 18, TypeScript, Tailwind 3, Framer Motion y Space Grotesk (400/500/600/700). Renderizado híbrido: home prerenderizada; propuestas y celebración con rutas dinámicas. No hay sistema multilingüe activo. Recursos comerciales en public, con algunas copias estáticas históricas en la raíz que Next no sirve como rutas. Sin AGENTS.md ni README general encontrados; instrucciones de propuestas en PROPUESTAS.md. Se conservan las modificaciones de paleta de la tarea anterior.

## Estado encontrado
- Home usa components/Hero.tsx: composición SaaS, palabra rotatoria, logotipo con muelles 3D, entrada con blur, fade por scroll y carrusel de tecnologías. components/hero-section.tsx conserva otra composición antigua pero no está montado.
- Servicios y ventajas con tarjetas pequeñas, escuchas de scroll repetidas y apariciones/reapariciones. Wrapper adicional de home inicia cada sección con opacity:0. El contenido existe en HTML pero depende de JS/scroll para verse.
- Portfolio: nueve proyectos, sin resultados cuantificados acreditados; diálogos activados desde divs sin semántica de botón, imágenes fill sin sizes y claves repetidas por título.
- Contacto usa mailto, sin servidor de envío. Cuerpo sin codificación segura. Footer usa .com, mientras contacto usa .tech. No se envían mensajes en pruebas.
- Metadata genérica, sin canonical, Open Graph comercial, sitemap ni JSON-LD. robots excluye propuestas. Adviento personal sin noindex. Cumpleaños ya usa noindex.
- Build ignora errores TypeScript. Lint abre un asistente porque faltan ESLint y configuración. Tests existentes: autenticación de propuestas e integración HTTP.
- Tema oscuro predeterminado con selector claro/oscuro; algunos grises azulados y superficies glass. No se detectan rastreadores en las páginas comerciales.

## Referencias externas
La web pública redirige de https://scwebstudio.tech a https://www.scwebstudio.tech/: se usa www como origen canónico. Revisión consultiva, sin cambios en producción. Referencia: https://developers.google.com/search/docs/fundamentals/seo-starter-guide . Búsqueda exploratoria de «diseño web Mallorca»: Dimage, DerekSolutions, Etnia y otras agencias segmentan web/apps/SEO. Oportunidad: explicar problemas concretos de pequeños negocios y mostrar trabajos existentes sin promesas ni precios inventados. No se atribuyen posiciones estables ni volúmenes a esta muestra.

## Límites
El host del navegador integrado devuelve «browser access host is unavailable», por lo que no se pudieron realizar capturas iniciales. HTML inicial guardado localmente en /tmp/sc-before.html. Sin acceso a Search Console, Google Business Profile, datos de usuarios reales ni métricas Lighthouse iniciales. No se conocen razón social, domicilio fiscal ni política legal aprobada: no se inventan textos legales. Experiencias personales y privadas quedan fuera de la reescritura comercial.

# Transformación comercial de SC WebStudio

## Fase 1 · Auditoría de la base local

- Next.js App Router, React, TypeScript, Tailwind y Framer Motion. La portada y seis servicios se prerenderizan. Las propuestas privadas y las experiencias personales usan rutas independientes, con middleware, sesión o backend específico según la experiencia. Los archivos estáticos históricos de raíz no forman parte del recorrido público actual.
- La portada activa empieza con `components/Hero.tsx`. La composición tipográfica a pantalla completa usa Space Grotesk, entrada escalonada, respuesta al ratón y desvanecimiento por scroll. El tema oscuro es el predeterminado. La cabecera fija cuenta con menú móvil, selección de tema en escritorio y acceso privado. Conservar su código, estilos y recursos.
- La portada ya cuenta con un sistema editorial de superficies neutras, acento rojo, contenedores fluidos, `Reveal` y componentes que respetan la preferencia de movimiento reducido. La intro ofrece contenido visible en HTML y desplazamiento nativo. Las experiencias con vídeos pertenecen a rutas privadas y quedan fuera de esta intervención.
- El portfolio contiene nueve fichas con imágenes locales optimizadas, carrusel por scroll y teclado, y diálogos Radix. Los textos sirven como inventario inicial de funcionalidades. Los nombres comerciales, los resultados y los enlaces públicos requieren confirmación antes de publicarse.
- El formulario prepara un correo mediante `mailto`, con validación nativa, codificación del contenido y estado accesible. El visitante debe enviar el borrador desde su aplicación. No hay un backend para leads comerciales ni un número confirmado para WhatsApp. Los backends de las experiencias privadas y personales son independientes del contacto comercial.
- La base SEO ya incluye canonical, Open Graph, sitemap, robots, Organization, Service y breadcrumbs donde corresponde. Los enlaces a servicios y las anclas existentes tienen cobertura HTTP. No se encontraron etiquetas activas de analítica o publicidad en las rutas comerciales.
- Riesgos por medir en navegador: tamaño y entrega de imágenes del carrusel, coste de filtros y movimiento de los componentes interactivos, legibilidad en móvil y rendimiento real. El hero tipográfico evita cargar vídeo o imágenes grandes al entrar. La fuente existente se descarga durante el build mediante `next/font`.

## Fases y criterios de aceptación

| Fase | Estado | Entrega y dependencias |
| --- | --- | --- |
| 1. Auditoría | Completada | Inventario de rutas, componentes, activos, navegación, SEO, contacto y riesgos. |
| 2. Portada | Implementada | Intro y cabecera intactas. Propuesta comercial tras la intro, H1 visible, necesidades enlazadas, resumen de las tres ofertas y sectores, portfolio con contexto de negocio, marketing, método, preguntas y diagnóstico por el contacto existente. |
| 3. Ofertas y sectores | Implementada | Tres ofertas diferenciadas y tres experiencias sectoriales en portada con ejemplos, alcance configurable y diagnóstico contextual. |
| 4. Casos de estudio | Implementada localmente | Nueve fichas enlazadas desde el carrusel y los sectores. Tres proyectos con estado pendiente. Enlaces, permisos y métricas requieren confirmación antes de publicar. |
| 5. Captación y gestión | Implementada localmente, activación pendiente | Retirada validada. SC Business Suite y captación con almacenamiento verificado, pipeline, seguimientos, reuniones, cualificación, plantillas, resumen y atribución. Requiere aprovisionamiento manual y aviso de privacidad. |
| 6. Landings y búsqueda local | Implementada localmente | Siete landings, dos redirecciones permanentes, enlaces de portfolio y diagnóstico contextual. Activación y comprobación en el dominio pendientes. |
| 7. SEO, rendimiento y accesibilidad | Implementada localmente | Comparativa de laboratorio, mejoras de carga y accesibilidad, regresiones y lista de preparación. Activación y métricas de campo pendientes. |
| 8. Analítica y validación | Implementada localmente | Consent Mode v2 básico, GTM con carga condicionada, eventos tipados y medición de leads confirmados. Políticas, Preview y publicación manual pendientes. |

La transformación pública llega hasta la fase 4. El diagnóstico conserva el borrador y el correo directo. Los enlaces contextuales precargan valores editables de sector y objetivo. Las propuestas privadas mantienen su acceso y sus propios recursos.

## Comprobaciones de regresión

La suite pública cubre el eslogan previo al H1, el orden editorial, las ofertas y los sectores, los destinos de los CTA y los recursos. La suite privada cubre el acceso existente. La revisión de estados visuales y movimiento en navegador complementa estas comprobaciones.

Validado localmente con Node 24.16.0 y pnpm 10.10.0. Compilación, TypeScript, cuatro pruebas unitarias de propuestas y ambas suites HTTP correctas. ESLint informa de 58 advertencias preexistentes y cero errores. Chrome comprobó 1440, 390 y 320 px, tema claro y oscuro, movimiento reducido, desvanecimiento por scroll con movimiento activo, menú móvil, carrusel y su diálogo, anclas del diagnóstico y contenido comercial sin JavaScript. La suite comprobó la codificación del borrador y Chrome verificó el acceso al formulario. No se enviaron mensajes.

## Fases 3 y 4 · Inventario del portfolio

Las fichas contrastan el portfolio anterior, el catálogo público de servicios, el historial local de `components/projects-section.tsx` (especialmente `031067a` y `58d0332`) y las nueve capturas asociadas. «Desarrollado» indica trabajo descrito como realizado en el historial. El estado de producción y las URL de demo o producción quedan pendientes en los nueve casos. Las páginas usan títulos descriptivos y beneficios previstos. No se han inferido tecnologías ni resultados de las imágenes.

| Ficha | Activo existente | Estado editorial y verificación |
| --- | --- | --- |
| Productos y pedidos en un solo lugar | `happycheese.png` | Desarrollado según el historial. Ejemplo de catálogo y pedido aplicable a hostelería. Confirmar autorización de marca y enlace público. |
| Toda la gestión, conectada | `lify.png` | Desarrollado según el historial. El activo muestra una web de máquinas expendedoras. Confirmar autorización y despliegue del panel. |
| Clases y reservas desde el móvil | `soro.png` | Desarrollado según el historial. Referencia directa para deporte. Confirmar enlace, permiso y funciones disponibles actualmente. |
| Una presencia online renovada | `asce.png` | Desarrollado según el historial. La captura muestra una web de asesoría. Confirmar permiso y URL. |
| Reservas online sin llamadas | `reserva-min.png` | **Estado por confirmar.** La captura permite describir un flujo, pero falta verificar su procedencia, permiso, cliente, integración y disponibilidad. Se presenta como ejemplo aplicable a bienestar. |
| Los datos de tu negocio, a mano | `dashboard-min.png` | **Estado por confirmar.** La captura muestra un panel de servicio técnico atribuido a un tercero. La presentación utiliza una portada tipográfica. Confirmar autoría y sustituir por una captura propia autorizada antes de mostrar una interfaz. |
| Una aplicación para aprender idiomas | `talk-min.jpg` | **Estado por confirmar.** La imagen acredita la identidad visual. Confirmar si el trabajo quedó en concepto, prototipo, desarrollo o app publicada. |
| Una web profesional para darse a conocer | `plur-min.png` | Desarrollado según el historial. La captura muestra servicios náuticos. Confirmar permiso y URL. |
| El primer paso de un negocio en internet | `digital-min.png` | Desarrollado según el historial. Confirmar cómo se relaciona con la ficha de gestión de operaciones, pues ambas imágenes muestran una identidad vinculada. |

Las referencias privadas, incluidas las demostraciones conceptuales y propuestas de digitalización, siguen fuera del catálogo público. El modelo admite esos estados para futuras fichas con permiso. Las fichas públicas resuelven desde enlaces HTML y tienen canonical, metadatos propios y breadcrumbs. Las experiencias sectoriales permanecen en portada, con datos reutilizables para la fase de landings.

### Validación de las fases 3 y 4

- Compilación de producción, TypeScript, cuatro pruebas unitarias y suites HTTP pública y privada correctas. La suite pública verifica 16 páginas, 44 enlaces, 30 recursos, canonical, sitemap y 404.
- ESLint conserva exactamente las 58 advertencias preexistentes, con cero errores.
- Chrome comprobó 320, 390 y 1440 px, ambos temas, movimiento reducido, desvanecimiento por scroll, menú móvil, carrusel y cierre del diálogo. Los CTA contextuales trasladan el foco al diagnóstico, conservan el mensaje escrito y precargan valores editables. El teclado permite desplegar las fichas sectoriales y abrir los casos desde el HTML sin JavaScript. No se enviaron correos.


## Fase 5 · Captación y gestión comercial

Primero se auditó y retiró el módulo experimental. La retirada se validó con compilación y suites HTTP antes de incorporar la suite. El [informe de retirada](docs/AI-OFFICE-DECOMMISSION.md) recoge los activos retirados, las relaciones, las operaciones externas y el SQL manual.

SC Business Suite conserva el acceso de propuestas y exige autorización de propietario. Incluye registro y edición de clientes potenciales, historial, cualificación, etapas, seguimientos, reuniones, plantillas manuales y resumen. El formulario público conserva el correo mientras falte configuración. Cuando se habilita, confirma solo solicitudes persistidas, con limitación de frecuencia, idempotencia, información de privacidad y captura de UTM declaradas. «Actividad reciente» y la lista de pendientes sirven de bandeja interna. Las futuras notificaciones externas pueden consumir los eventos almacenados con autorización, sin disparar comunicaciones desde la captación actual.

Antes de habilitar datos reales, el propietario debe revisar el inventario del esquema retirado, aprobar copia y clasificación de registros, aplicar el SQL nuevo manualmente y publicar el aviso de privacidad. Sigue pendiente cualquier traslado de registros históricos que el propietario identifique como activos. Las landings, las etiquetas publicitarias y el despliegue no forman parte de esta fase.

Validación de fase 5: compilación, TypeScript, cuatro unitarias de propuestas y suites HTTP pública y privada. ESLint mantiene 58 advertencias preexistentes y cero errores. PostgreSQL desechable validó retirada y RLS de la suite. Chrome verificó escritorio y móvil, ambos temas, alta pública y manual, atribución, cualificación, pipeline, reuniones y plantillas con datos sintéticos.

## Fase 6 · Landings y búsqueda local

La auditoría local encontró seis servicios enlazados desde portada, pie y servicios relacionados. Todos tenían canonical, sitemap y metadatos propios. Diseño web y software cubrían la misma necesidad que sus nuevas URLs. Apps tenía ya la URL solicitada. Tienda, digitalización y SEO atendían necesidades distinguibles. Las tres soluciones sectoriales se describían solo en portada.

| URL canónica | Decisión e intención |
| --- | --- |
| `/diseno-web-mallorca` | Sustituye `/paginas-web-para-empresas` con 308 y conserva la consulta. Destino prioritario para web a medida y futura campaña. |
| `/software-a-medida-mallorca` | Sustituye `/software-a-medida` con 308 y conserva la consulta. Implementación de plataformas e integraciones. |
| `/desarrollo-apps-mallorca` | Conserva URL y orienta el contenido a producto a medida, desde definición hasta pruebas. |
| `/marketing-digital-mallorca` | Nueva página de campañas, contenido, redes y rendimiento. Distingue la inversión de la gestión. |
| `/soluciones/restaurantes` | Nueva página de carta, reservas y pedidos directos. |
| `/soluciones/bienestar` | Nueva página de citas, servicios y agendas. |
| `/soluciones/deporte` | Nueva página de clases, socios, reservas y administración del centro. |
| `/tiendas-online-mallorca` | Se conserva para catálogo, compra y gestión de pedidos. |
| `/digitalizacion-empresas-mallorca` | Se conserva para revisión y priorización de procesos. |
| `/seo-mallorca` | Se conserva para posicionamiento orgánico y revisión técnica. |

Las landings enlazan casos del portfolio con su estado y el beneficio indicado como previsto. Las capturas con permisos pendientes siguen en su ubicación anterior. Las nuevas páginas usan referencias editoriales al caso. La carta bilingüe y la agenda de ejemplo usan datos ficticios. La carta incluye categorías, precios y alérgenos ficticios, sin fotos. La agenda no pide datos personales. Ninguna demostración envía pedidos, citas ni pagos.

El diagnóstico conserva objetivos y sectores editables y lleva la URL de la landing, servicio, oferta, sector de origen, CTA y UTM disponibles. Los enlaces entre soluciones trasladan la campaña por URL sin instalar etiquetas ni usar cookies de atribución. El endpoint normaliza ese contexto en el JSON de atribución existente y el CRM lo muestra en la ficha. El borrador de correo también incluye el contexto. No se requiere una migración.

El sitemap excluye las rutas redirigidas e incluye las siete canónicas. Las landings tienen H1 visible, canonical, Open Graph, Service y BreadcrumbList. El sitio conserva las rutas privadas y la composición inicial de portada.

Antes de publicar: confirmar permisos y enlaces del portfolio, publicar el aviso de privacidad aprobado y habilitar la captación conforme a la fase 5. Validar indexación y rendimiento en el dominio. La revisión de Ads queda pendiente del lanzamiento autorizado.

Validación de fase 6: compilación, TypeScript, cuatro pruebas unitarias, SQL local y suites HTTP pública y privada correctas. La suite pública verifica 20 páginas, 56 destinos de enlace y 31 recursos, incluidas las dos redirecciones con UTM. ESLint mantiene 58 advertencias preexistentes y cero errores. Chrome verificó las siete landings a 320, 390 y 1440 px, ambos temas, movimiento reducido, CTA prioritaria visible, navegación, demostraciones y contenido esencial sin JavaScript. Un fixture de PostgreSQL en loopback confirmó la persistencia de contexto y UTM al solicitar un diagnóstico desde la carta de prueba, junto con los flujos privados de la suite.


## Fase 7 · Calidad técnica y preparación

La fase conserva la composición de portada y las experiencias cinematográficas. Se separó la validación del CRM del código público, se ajustó la precarga de logotipos, se reservaron dimensiones del selector de tema y se difirió vídeo de scroll en pádel. Los nombres accesibles y controles conservan teclado y foco. La copia pública de una captura atribuida a terceros se retiró. El original y los vídeos se conservan.

Se verificaron los 20 canonical, alcanzabilidad, dos redirecciones 308 de un salto con la consulta conservada, structured data, sitemap, robots, 404 y aislamiento privado. El panel RSVP usa Authorization para sus consultas y conserva compatibilidad con el enlace previo. La API sigue respondiendo con caché privada y se limitan referrers. La retirada del módulo experimental sigue verificada.

La comparativa registra Lighthouse en portada y diseño web, y Chrome/axe en 27 rutas con dos perfiles. Se mantiene la comprobación de contraste de Lighthouse en portada y quedan 54 advertencias ESLint preexistentes. [Auditoría y comparativa](docs/PERFORMANCE.md)

Antes de publicar, el propietario debe resolver el aviso de privacidad, autorizaciones del portfolio, configuración del CRM y rotación de la clave local de RSVP. Tras autorizar despliegue, verificar canonical, redirecciones, activación y Search Console. [Preparación, rollback y Search Console](docs/PRODUCTION-READINESS.md)


## Fase 8 · Analítica y consentimiento

La auditoría inicial encontró atribución CRM y UTM, sin código activo de GA4, GTM, Consent Mode, preferencias ni eventos. Se implementó Consent Mode v2 básico, preferencias versionadas y revocables y carga única de GTM según la elección. La medición es de ámbito comercial. El ID de flujo facilitado es `G-706LWPEEKP`, en la propiedad `569435312` y con el contenedor `GTM-PPFZRW9M`.

`generate_lead` requiere confirmación HTTP 201 de persistencia. Los clics y borradores se contabilizan aparte. `book_meeting` se reserva para una futura confirmación real. La atribución comercial existente se conserva en CRM, y los eventos de Google usan exclusivamente contexto canónico permitido.

La activación sigue deshabilitada hasta aprobar y publicar las políticas y completar la configuración y validación manual de Google. Se conservan las dependencias de publicación de la fase 7. [Arquitectura, inventario de eventos y traspaso](docs/ANALYTICS.md)

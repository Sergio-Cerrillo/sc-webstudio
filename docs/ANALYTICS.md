# Analítica, consentimiento y conversiones

## Punto de partida y estado

El código activo, los recursos públicos y las variables locales no contenían una instalación de GA4, GTM, Consent Mode, preferencias de cookies ni un sistema de eventos. El diagnóstico ya distinguía el borrador de correo de la persistencia en SC Business Suite y conservaba la atribución comercial y las UTM en su propio registro.

Datos facilitados por el propietario: dominio `https://www.scwebstudio.tech`, contenedor `GTM-PPFZRW9M`, propiedad GA4 **SCWebStudio** `569435312` y flujo web `G-706LWPEEKP`. Search Console está configurada y vinculada con GA4, y existe un Perfil de Empresa de Google según la información facilitada. La revisión local no verifica el contenido de estas cuentas. Las etiquetas, activadores y dimensiones de abajo requieren configuración y aprobación manual.

## Configuración del build

| Variable | Valor o decisión |
| --- | --- |
| `SC_ANALYTICS_ENABLED` | `false` por defecto. Activar en el build autorizado cuando los pasos de publicación estén aprobados. |
| `SC_GTM_CONTAINER_ID` | `GTM-PPFZRW9M`. Único cargador de Google en la aplicación. |
| `SC_GA_MEASUREMENT_ID` | `G-706LWPEEKP`. Se usa para comprobar la configuración y desactivar la medición al revocar. La inicialización del flujo se configura en GTM. |
| `SC_ANALYTICS_PRIVACY_URL` | Ruta local a la política de privacidad publicada y aprobada. |
| `SC_COOKIE_POLICY_URL` | Ruta local a la política de cookies publicada y aprobada. |
| `SC_CONSENT_VERSION` | Versión de las finalidades y del texto aprobado. Cambiarla cuando sea necesario pedir una nueva elección. |

Los módulos personales y privados, las rutas de error y las API quedan fuera de la lista de páginas comerciales medibles. El enlace de cabecera al área privada hace una navegación de documento completo. La capa de datos usa las rutas canónicas y carece de datos de CRM o de identificación del visitante.

## Consentimiento

Consent Mode v2 en modo básico con `analytics_storage`, `ad_storage`, `ad_user_data` y `ad_personalization` inicialmente denegados. La aplicación registra el estado localmente en `dataLayer` antes de insertar GTM. No inserta scripts ni iframes externos sin consentimiento de analítica. Los permisos publicitarios se pueden elegir de forma independiente, y esta fase carece de etiquetas publicitarias. Una elección exclusivamente publicitaria deja GTM bloqueado. [Google Consent Mode básico](https://developers.google.com/tag-platform/security/concepts/consent-mode)

La primera capa ofrece aceptar, rechazar y configurar con el mismo estilo. El diálogo admite teclado y las preferencias se pueden reabrir en el pie. La decisión se guarda localmente con fecha y versión durante 180 días y se sincroniza entre pestañas. Al retirar un permiso, el código actualiza Consent Mode, elimina las cookies propias de Google reconocibles y reinicia el documento si el contenedor se había ejecutado. Las cookies necesarias quedan fuera de esa limpieza. La retirada opera hacia adelante. El propietario debe comprobar en preproducción los dominios, rutas de cookies, textos finales y etiquetas reales. [AEPD sobre la elección de cookies](https://www.aepd.es/guias/guia-cookies.pdf)

## Eventos y parámetros

| Evento | Cuándo se emite | Contexto |
| --- | --- | --- |
| `page_view` | Al aceptar analítica en la página actual, o al abrir una ruta comercial distinta con permiso. | Ruta canónica, tipo de página y entrada medida. Cambios de fragmento o consulta no cuentan como visita. |
| `view_service` | Una vez por visita a un servicio o solución sectorial. | Servicio y sector de catálogo. |
| `view_project` | Apertura de una ficha de caso o de un proyecto del carrusel. | Proyecto y sector de catálogo. Una apertura repetida del mismo diálogo en la misma visita se deduplica. |
| `whatsapp_click` | Clic en un enlace HTTPS de WhatsApp reconocido. | `contact_method=whatsapp` y ubicación disponible. Todavía no hay un enlace comercial activo. |
| `phone_click` | Clic en un enlace de teléfono. | `contact_method=telefono` y ubicación disponible. |
| `email_click` | Clic en un enlace de correo o apertura de un borrador desde el formulario. | `contact_method=correo`. El borrador usa `cta_location=borrador`. |
| `form_start` | Primer cambio en el formulario durante esa visita. | `form_type=diagnostico` o `diagnostico_borrador`, y contexto permitido de la landing. |
| `generate_lead` | Únicamente al recibir HTTP 201 del endpoint que confirma persistencia. | `form_type=diagnostico` y contexto permitido. Se deduplica por solicitud en memoria, sin incluir su ID en Google. |
| `book_meeting` | Reservado en el contrato de eventos. | Se conectará a un flujo que confirme una cita real. La agenda ficticia y las reuniones internas no lo emiten. |

Campos de capa de datos: `event`, `page_type` (`home`, `service`, `industry`, `project`), `page_location` (origen canónico y ruta), `page_referrer` vacío, `service_name`, `project_name`, `industry`, `cta_location` (`footer`, `diagnostico`, `landing`, `borrador`, `portfolio`, `cabecera`, `cierre` o `demostracion`), `contact_method`, `landing_page` y `form_type`. Se emiten valores nulos para limpiar campos ajenos al evento anterior. La entrada medida se determina tras el consentimiento. Un origen de formulario recogido de la navegación se resuelve contra el catálogo.

El código omite nombres de personas, correo, teléfono, cuerpo de mensajes, enlaces de contacto, credenciales, IDs de solicitudes, hash, consulta y referrer bruto. Las UTM se conservan en los enlaces y los dos 308 y pertenecen a la atribución comercial del CRM. No se envían a Google valores UTM arbitrarios que puedan contener datos personales. No se recuperan eventos anteriores a la aceptación.

## Configuración manual de GTM y GA4

1. Abrir **Administrar → Flujos de datos → Web** en la propiedad `569435312` y comprobar que el dominio y el ID del flujo son `www.scwebstudio.tech` y `G-706LWPEEKP`. Desactivar **Medición mejorada** en este flujo, incluida la detección de páginas por historial, interacciones de formularios y clics salientes. Revisar las configuraciones del Google tag y desactivar captura automática de datos proporcionados por usuarios, señales y enlaces entre dominios que no estén aprobados. [Google sobre page views manuales](https://developers.google.com/analytics/devguides/collection/ga4/views)
2. En un espacio de trabajo de `GTM-PPFZRW9M`, inventariar primero etiquetas y activadores existentes. Evitar etiquetas de GA4 duplicadas, scripts personalizados, activadores de historial y clics genéricos, etiquetas publicitarias y un segundo gestor de consentimiento. Activar la vista general de consentimiento para revisar cada etiqueta.
3. Crear variables **Data Layer Variable**, versión 1, con el nombre exacto de cada parámetro de la tabla anterior excepto `event`. Activar la variable integrada **Event**. Para valores booleanos de configuración usar **false** real si la interfaz requiere una variable Custom JavaScript que devuelva `false`.
4. Crear o consolidar **SC · Google tag GA4**, tipo Google tag, ID `G-706LWPEEKP`. Activador **Page View · All Pages** del contenedor que solo carga tras consentimiento, frecuencia una vez por documento y comprobación adicional `analytics_storage`. En configuración fijar `send_page_view=false`, `allow_google_signals=false`, `allow_ad_personalization_signals=false`, `page_location={{DLV - page_location}}` y `page_referrer` vacío. Revisar en Preview que la etiqueta de configuración preceda a los eventos manuales. [Configuración del Google tag](https://developers.google.com/analytics/devguides/collection/ga4/reference/config)
5. Crear **SC · Eventos comerciales**, tipo Google Analytics GA4 Event, con el mismo flujo y nombre `{{Event}}`. Mapear los diez parámetros de la lista mediante las DLV. Añadir comprobación `analytics_storage`. Activador **Custom Event** con regex exacta `^(page_view|view_service|view_project|whatsapp_click|phone_click|email_click|form_start|generate_lead|book_meeting)$`. Frecuencia una vez por evento. Revisar que los parámetros nulos se omiten en la solicitud y que la URL de página y el referrer respetan la lista permitida.
6. Crear dimensiones personalizadas con ámbito **Evento** para `page_type`, `service_name`, `project_name`, `industry`, `cta_location`, `contact_method`, `landing_page` y `form_type` según los informes que necesite el estudio. Las dimensiones estándar ya cubren información de página. Marcar solo `generate_lead` como evento clave. Reservar `book_meeting` para cuando exista confirmación real. [Eventos clave de GA4](https://support.google.com/analytics/answer/12844695)
7. Mantener el espacio de trabajo sin publicar hasta la validación del propietario. Los cambios de GTM puestos en producción también necesitan control de versiones para poder volver al contenedor previo.

## Validación antes de publicar

- Abrir Tag Assistant Preview en un entorno autorizado y limpio. En primera visita y rechazo, confirmar en Red que no hay peticiones a Google. En analítica solo, verificar el estado concedido de analítica y los tres permisos publicitarios denegados. En aceptar todas, comprobar los cuatro valores. Revocar y confirmar que cesan las peticiones y se elimina almacenamiento opcional reconocible. [Diagnóstico de consentimiento con Tag Assistant](https://developers.google.com/tag-platform/security/guides/consent-debugging)
- Confirmar una visita por ruta, sin duplicados al cambiar UTM o anclas. Verificar que la vista de proyecto, clics y formulario se distinguen. Probar éxito, error y borrador con datos sintéticos. Solo el éxito del endpoint debe producir `generate_lead`. Revisar el payload de Red en lugar de limitarse a la lista de etiquetas disparadas.
- En **DebugView**, usar Preview o `debug_mode` solo en el entorno de pruebas. Confirmar nombres, orden y parámetros y repetir en **Tiempo real**. Comprobar que un acceso privado queda fuera. [Validación de GA4](https://developers.google.com/analytics/devguides/collection/ga4/troubleshoot)
- Para Ads en una fase futura autorizada, vincular la cuenta adecuada a GA4 y crear una acción de conversión a partir del evento clave `generate_lead`. Verificar una sola acción primaria, su método de recuento y la compatibilidad con los permisos publicitarios antes de utilizarla para pujas. Mantener clics secundarios fuera de la conversión principal. Con la sanitización actual la atribución de campaña detallada permanece en el CRM. Evaluar la señal necesaria para Ads con el propietario y validar el resultado real antes de depender de ella. [Conversiones de Google Ads basadas en GA4](https://support.google.com/analytics/answer/13965727)

## Bloqueos de producción

Avisos de privacidad y cookies aprobados y publicados, permisos de portfolio, configuración de Supabase y captación, rotación del acceso RSVP y autorización de despliegue. También se requieren revisión y publicación manual de GTM y comprobación de extremo a extremo con el flujo y dominio autorizados. No se ha configurado Google Ads, remarketing ni un número de WhatsApp.

## Comprobaciones locales

- `node --test scripts/analytics.test.mjs` comprueba la vigencia, versión, formato y granularidad de la preferencia. El recorrido HTTP público comprueba que el HTML inicial carece de scripts e iframes de Google.
- En Chrome se usó el contenedor indicado con todas las peticiones externas interceptadas, y un fixture de PostgreSQL desechable para la captación. El recorrido comprobó la primera visita, rechazo, analítica voluntaria, publicidad sin analítica, aceptación, retirada, teclado, ambos temas y axe. También comprobó navegación, eventos de contacto, deduplicación, respuesta a fallos, persistencia real en el fixture y ausencia de valores del formulario en la capa de datos.
- La pasada de laboratorio de Lighthouse con integración desactivada registró rendimiento móvil de 97 en portada y 98 en diseño web, frente a 96 y 98 en fase 7. Axe no detectó incidencias en 54 observaciones. CDP registró unos 7,2 KiB adicionales de JavaScript transferido por esas páginas. Es una pasada local y los tiempos varían. La validación de la etiqueta real sigue pendiente de Preview.

Pasaron build, TypeScript, unitarias y suites HTTP pública y privada. ESLint mantuvo 54 advertencias preexistentes y cero errores.

# Preparación para publicar SC WebStudio

## Estado

| Área | Estado |
| --- | --- |
| Sitio, landings, portfolio, propuestas y RSVP | Build y regresiones locales. Verificar dominios, navegación y cabeceras en el entorno autorizado. |
| Diagnóstico y SC Business Suite | Correo como alternativa durante la desactivación. Captación, autorización y CRM verificados con datos sintéticos en loopback. |
| SQL y retirada | Archivos preparados y probados en PostgreSQL desechable. El propietario revisa y ejecuta SQL remoto manualmente, con copia verificada y aprobación. |
| Privacidad y derechos | Requiere aprobar y publicar el aviso, y confirmar derechos de cada captura y autorización de marca o enlace que se vaya a publicar. |
| Medición externa | Requiere publicación autorizada y verificación del propietario. Los resultados de laboratorio no certifican indexación, rendimiento real ni cumplimiento integral WCAG. |

## Entorno

- `PROPOSALS_ACCESS_KEY` queda en servidor y protege el acceso inicial. Revisar HTTPS y cookies `Secure`, `HttpOnly` y `SameSite`.
- `NEXT_PUBLIC_SUPABASE_URL` identifica el proyecto. `BUSINESS_SUITE_SUPABASE_PUBLISHABLE_KEY` usa solo una clave publicable o anónima. La cuenta de propietario existente recibe membresía explícita.
- `BUSINESS_SUITE_ORIGIN` usa el origen HTTPS canónico. `BUSINESS_SUITE_INTAKE_SECRET` queda en servidor. La base almacena su digest SHA-256, nunca el valor. `BUSINESS_SUITE_PRIVACY_URL` apunta al aviso aprobado y `BUSINESS_SUITE_PRIVACY_VERSION` coincide con la versión registrada. Definirlos en el build que vaya a habilitar el formulario. Ver [activación de Business Suite](BUSINESS-SUITE.md).
- `SUPABASE_SERVICE_ROLE_KEY` y `BOSSBIRTHDAY_ADMIN_KEY` son exclusivos de servidor para el RSVP. `BOSSBIRTHDAY_RSVP_TABLE` es opcional, con el nombre configurado por el propietario. Mantener el proyecto, tabla y políticas existentes. Nunca poner una clave de servicio en variables públicas.
- El correo de contacto publicado es `info@scwebstudio.tech`. Verificar recepción con el propietario. La aplicación genera un borrador local o guarda en CRM según la configuración. Antes de incorporar un proveedor de correo, confirmar servicio, remitente, configuración DNS y operación autorizada. El canal WhatsApp necesita un número habilitado y confirmado por el propietario.

## Secuencia de publicación y activación

1. Confirmar autorización de despliegue. Identificar la versión anterior, guardar la configuración por entorno sin secretos en Git y disponer de un rollback al build anterior. Usar Node admitido y pnpm declarado con lockfile congelado. Publicar el build Next con protección privada. `out/` y las copias estáticas históricas excluyen la protección actual.
2. Verificar `https://www.scwebstudio.tech` como canonical, HTTPS y redirección de variantes del dominio. Confirmar nombre, correo, teléfono, perfil social y ámbito Mallorca con el propietario. No se publica una dirección física sin verificar.
3. Publicar y revisar el aviso de privacidad aprobado antes de habilitar captación. Confirmar derechos de las imágenes con el inventario de [ROADMAP.md](../ROADMAP.md). La captura de panel de terceros se conserva como original fuera de `public/`. Los permisos de las capturas restantes y sus enlaces reales siguen pendientes de verificación.
4. Si el propietario autoriza operaciones en Supabase, ejecutar primero `supabase/checks/retired_office_inventory.sql`. Revisar recuentos, dependencias, publicaciones y funciones. Obtener copia cifrada por entorno y probar su restauración. Archivar solo después de comprobar el resultado y aprobar `20261212000100_archive_retired_office.sql`. La purga `20261212000200_purge_retired_office.sql` es una operación independiente, requiere aprobación expresa y queda bloqueada con registros comerciales o dependencias activas. La creación del nuevo esquema no depende de la purga. Ver [informe y recuperación](AI-OFFICE-DECOMMISSION.md).
5. Aplicar manualmente `20261212000300_business_suite.sql`, exponer solo el esquema previsto además de los ya activos, ejecutar `supabase/manual/business_suite_configure.sql` y verificar con `supabase/checks/business_suite_verify.sql`. Verificar sesión de propietario y denegación a una cuenta sin permiso. Activar la captación con las variables previas y probar con una solicitud sintética. Confirmar la fila y su atribución. Verificar que la infraestructura confiable establece las cabeceras de origen e IP reenviadas que usa la aplicación.
6. Comprobar portada, siete landings y los dos 308 con consulta preservada. Revisar canonical, recursos Range para vídeos, contrastes en los dos temas, móvil y teclado. Probar diagnóstico, borrador si procede, login y cierre, rutas de CRM, demos, RSVP sin crear registros innecesarios y 404 de las rutas retiradas. Confirmar `no-store`, `noindex` y ausencia de filtraciones en páginas privadas.
7. Si la captación falla, desactivar sus variables y reconstruir para restaurar el correo. Si el problema es general, volver al build anterior autorizado y mantener desactivadas las integraciones no verificadas. Revertir datos solo mediante un plan aprobado por el propietario y copia probada, conservando las solicitudes recibidas desde el corte.

## Cabeceras y CSP

El build desactiva `X-Powered-By`, declara `nosniff` y limita el referrer entre orígenes. Propuestas sigue usando la política `same-origin`, protección de frames y caché privada. La API de RSVP declara `private, no-store`. El panel limita el referrer y envía la clave en Authorization al consultar. Se conserva el formato de acceso anterior, que puede quedar en historial o logs por llevar la clave en la URL inicial. La clave local de RSVP coincidía con un término de uso común. El propietario debe rotarla por una aleatoria y revisar sus enlaces antes de publicar. No se verificó la configuración de producción. El diagnóstico valida origen, tamaño y formato, y el backend aplica idempotencia, permisos y límites. Supervisar límites bajo tráfico real y confirmar el proxy durante la publicación.

Se deja CSP para comprobación en un entorno autorizado. Next y el selector de tema usan scripts inline. Framer Motion y los vídeos sincronizados dependen también de estilos inline y peticiones multimedia con Range. Una política estricta necesita inventario por ruta y una prueba en modo Report-Only con los orígenes de despliegue, seguida de pruebas de hidratación, temas, propuestas, vídeos y CRM. Documentar el impacto sobre el prerenderizado antes de introducir nonces.

## Activación de medición

Mantener `SC_ANALYTICS_ENABLED=false` hasta que estén aprobadas y publicadas las políticas de privacidad y cookies. El flujo previsto es `G-706LWPEEKP` a través de `GTM-PPFZRW9M`. Revisar el inventario del espacio de trabajo y verificar la configuración manual en Preview antes de publicar el contenedor y habilitarlo en el build autorizado. Confirmar ausencia de peticiones con rechazo, validar la revocación y probar un lead sintético en DebugView. El rollback más rápido de medición es desactivar el build y conservar captación operativa. [Arquitectura y pasos de GTM y GA4](ANALYTICS.md)

## Search Console después de publicar

1. El propietario verifica la propiedad de dominio `scwebstudio.tech` por DNS y comprueba el origen de producción canónico. [Verificación de propiedad](https://support.google.com/webmasters/answer/9008080).
2. Revisar robots y los 20 canonical del sitemap desde el dominio. Enviar `https://www.scwebstudio.tech/sitemap.xml` y confirmar que se procesa. [Informe de sitemaps](https://support.google.com/webmasters/answer/7451001).
3. Inspeccionar portada, las landings y casos representativos. Comparar canonical seleccionada por Google, prueba en vivo e indexación efectiva. Revisar los estados de las rutas antiguas y los informes de páginas no indexadas. [Inspección de URL](https://support.google.com/webmasters/answer/9012289/).
4. Registrar consultas, páginas, clics, impresiones y cobertura. Revisar Core Web Vitals de campo al percentil 75 separado por dispositivo cuando haya datos suficientes. Objetivos: LCP ≤ 2,5 s, INP ≤ 200 ms, CLS ≤ 0,1. [Web Vitals](https://web.dev/articles/vitals).

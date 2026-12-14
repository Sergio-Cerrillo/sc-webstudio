# SC Business Suite

`/propuestas/business-suite` centraliza la gestión comercial. Tras la clave compartida de propuestas se requiere una cuenta de propietario de Supabase inscrita en el esquema de gestión. La sesión de propietario tiene duración limitada y está vinculada a la sesión de propuestas que la inició. El catálogo, las demos privadas y el RSVP conservan sus propios accesos.

- General: resumen de etapas y vencimientos, actividad reciente.
- Comercial: alta y edición de clientes potenciales, cualificación, pipeline, registro de seguimientos y reuniones, plantillas editables.
- Negocio: enlace al catálogo de propuestas existente. Las reuniones registran una fecha de trabajo interna. Las plantillas se usan manualmente.
- La actividad de la suite registra altas, movimientos y seguimientos. No se envían notificaciones ni mensajes comerciales. El origen distinguido en la ficha es diagnóstico web o alta manual, con campos UTM cuando llegan al formulario.

## Activación manual

1. Revisar la retirada y preservar los registros comerciales en el entorno correspondiente. El inventario inicial y el orden figuran en el [informe de retirada](AI-OFFICE-DECOMMISSION.md). Si hay registros activos, documentar su traslado antes de purgar.
2. El propietario revisa y ejecuta `supabase/migrations/20261212000300_business_suite.sql` en SQL Editor. Esperado: un esquema nuevo con RLS, tablas comerciales y funciones de entrada y resumen. Ninguna tabla previa, cuenta o credencial cambia. En Data API añade `business_suite` a los esquemas expuestos, conservando los esquemas activos.
3. Generar un secreto aleatorio hex de 64 caracteres en el entorno del servidor. Calcular su SHA-256 sobre el texto hexadecimal. Copiar solo ese digest a `supabase/manual/business_suite_configure.sql` junto con el UID de una cuenta existente del propietario y la versión de privacidad aprobada. Ejecutar y mantener los valores fuera de Git.
4. Ejecutar `supabase/checks/business_suite_verify.sql`. Debe mostrar un esquema existente, al menos un propietario, captación configurada, RPC disponible para el rol anónimo, acceso denegado a la tabla de leads para ese rol y digest privado.
5. Configurar `NEXT_PUBLIC_SUPABASE_URL`, `BUSINESS_SUITE_SUPABASE_PUBLISHABLE_KEY` y las variables de captación de `.env.example`. Fijar `BUSINESS_SUITE_ORIGIN` al origen HTTPS exacto y `BUSINESS_SUITE_PRIVACY_URL` a una ruta local que sirva el aviso aprobado. La versión debe coincidir con la registrada en la base. El formulario público se genera en build con esa configuración. Mientras falte algún valor, sigue disponible el borrador de correo. La aplicación verifica el origen en cada solicitud y un secreto exclusivo de servidor autoriza la escritura; una clave publicable no puede leer ni escribir directamente los leads.
6. Verificar con una solicitud sintética en un entorno de prueba antes de publicar. Confirmar que llega al resumen, que una cuenta distinta no puede acceder y que la privacidad enlazada está disponible. Si cambia o se revoca el secreto, actualizar juntos el digest y el entorno. La fuente y las UTM se guardan en la ficha; la limitación temporal utiliza un identificador derivado sin guardar la IP en los leads. Verificar que el proxy confiable controla las cabeceras reenviadas.

Las credenciales del RSVP se mantienen separadas. Activar la suite no importa datos del esquema retirado. Cualquier migración de datos reales requiere inventario, mapeo de campos, verificación de deduplicación y aprobación del propietario.

## Pruebas SQL locales

```sh
BUSINESS_SUITE_PGLITE_MODULE=/ruta/local/a/pglite/dist/index.js node --test scripts/business-suite-sql.test.mjs
```

La prueba usa PostgreSQL desechable y datos sintéticos. Valida RLS, pertenencia, confirmación de guardado, idempotencia, privacidad, límites, CRM y conservación de Auth y RSVP. No requiere una clave ni contacta con Supabase.

## Tráfico web en el Resumen ejecutivo

1. Habilitar [Google Analytics Data API](https://developers.google.com/analytics/devguides/reporting/data/v1/quickstart) en un proyecto de Google Cloud y crear una cuenta de servicio dedicada.
2. En la gestión de acceso de la propiedad GA4 **SCWebStudio** (ID `569435312`), añadir el correo de la cuenta de servicio con rol **Lector**. El panel solicita exclusivamente el permiso OAuth `analytics.readonly`.
3. En el entorno del servidor, configurar `BUSINESS_SUITE_GA4_PROPERTY_ID` con el ID numérico y `BUSINESS_SUITE_GA4_CLIENT_EMAIL` y `BUSINESS_SUITE_GA4_PRIVATE_KEY` con los campos `client_email` y `private_key` del JSON de la cuenta de servicio. La clave admite saltos de línea reales o secuencias literales `\n`. Guardarla en el entorno privado, fuera de Git.
4. Reiniciar Next.js y abrir el Resumen ejecutivo con una sesión de propietario. Comparar los totales y el ranking de páginas con la misma propiedad y los últimos 30 días completos, hasta ayer, en la zona horaria de GA4.

Los informes agregados se conservan en caché durante 15 minutos. El panel de lectura es independiente de la activación del seguimiento público, que se configura según [Analítica y consentimiento](ANALYTICS.md).

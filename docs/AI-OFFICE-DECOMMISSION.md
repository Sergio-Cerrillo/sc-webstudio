# Retirada de AI Office

## Inventario y aislamiento

El módulo ocupaba `app/propuestas/ai-office`, `components/ai-office`, `lib/ai-office`, `workers/ai-office`, pruebas y documentación propias. La entrada del catálogo apuntaba a un dashboard y navegación independientes. Se retiran el acceso de propietario del experimento, CRM y pipeline experimentales, empleados, oficina virtual, prospección, oportunidades, tareas, actividad, automatizaciones y configuración. Las rutas POST de acciones generales, prospección y oportunidades y los endpoints de estado y eventos de la oficina desaparecen junto con sus páginas. Las rutas retiradas devuelven 404 con sesión. La protección general de propuestas continúa actuando antes del enrutado.

La oficina usaba PixiJS y Supabase Realtime. El worker mantenía heartbeat y colas, roles de Atenea, Alex y agentes históricos, prompts y plantillas, Groq/OpenRouter para redacción y Tavily/OSM/Consell/CSV para prospección. Scraper Kit era un motor externo opcional en loopback. La escena y los sprites se generaban en componentes. Se retiran la entrada del worker, los adaptadores, configuración y credenciales locales exclusivas, el conocimiento del experimento y las dependencias directas de PixiJS y Realtime. Se conserva el acceso HMAC, las propuestas, demos y recursos, Next Themes y el diseño compartido. El RSVP conserva su configuración Supabase, tabla y datos.

### Superficie retirada

- Base `/propuestas/ai-office` con `/acceso`, `/crm`, `/pipeline`, `/oficina`, `/empleados`, `/prospeccion`, `/oportunidades`, `/tareas`, `/actividad`, `/configuracion` y el despacho de módulos.
- Endpoints `/actions`, `/prospeccion/acciones`, `/oportunidades/acciones`, `/oficina/estado` y `/oficina/eventos`, bajo la misma base.
- Pruebas y utilidades `scripts/ai-office-*`, diez SQL de creación o ampliación sustituidos por el procedimiento de retirada, verificaciones y altas antiguas, y el directorio `docs/ai-office`.
- Comando `pnpm ai-office:worker`, configuraciones `AI_OFFICE_*`, valores locales exclusivos `GROQ_API_KEY` y `TAVILY_API_KEY`, y referencias exclusivas a `OPENROUTER_API_KEY`. Los valores nunca se copiaron al informe.
- Dependencias `pixi.js` y `@supabase/realtime-js` y sus entradas exclusivas en el lockfile. La comprobación congelada del lockfile pasó sin descargas.

## Operaciones externas pendientes

El propietario debe revisar VPS, contenedores, supervisores, automatizaciones, tareas programadas y variables de hosting por posibles instancias antiguas. Detener las instancias del worker, quitar el esquema retirado de los esquemas expuestos de Data API, retirar únicamente las claves dedicadas de Groq, OpenRouter y Tavily y revisar los ejecutables externos. Eliminar membresías, accesos o suscripciones de terceros requiere verificar primero la exclusividad. Conservar usuarios de Supabase Auth y credenciales compartidas. El propietario revisa también Realtime, cron y posibles webhooks, que pueden existir fuera del repositorio.

## Datos y orden de retirada

Se distinguen el proyecto Supabase remoto de las pruebas locales desechables. No se conectó al remoto ni se ejecutaron operaciones sobre él. El esquema experimental tenía 19 tablas en las migraciones locales. Su presencia y contenido reales deben confirmarse en el entorno destino.

- CRM experimental: propietarios, empresas, contactos, oportunidades, historial, perfil y evidencias. Contactos, oportunidades y evidencias dependen de empresas. El historial depende de oportunidades y las evidencias pueden enlazar contactos mediante una clave compuesta.
- Worker: identidad, presencia, empleados, tareas, intentos y eventos. Las tareas enlazan empleados. Intentos y eventos enlazan tareas. Propietarios e identidad del worker, así como el autor en algunas filas, referencian `auth.users`. Esas referencias son salientes y los usuarios se conservan.
- Oficina y prospección: eventos de oficina enlazan empleados. Candidatos enlazan fuentes y pueden enlazar empresas. Tarjetas comerciales enlazan candidatos. Pesos y consumo de búsqueda se almacenan aparte.

1. El propietario ejecuta `supabase/checks/retired_office_inventory.sql` en SQL Editor. Devuelve nombres, recuentos, claves foráneas, publicaciones y dependencias sin exportar datos personales. Si aparece una dependencia activa o registros que deban seguir operativos, se detiene el corte hasta planificar su traslado.
2. Antes de aprobar cambios, obtener un backup cifrado y privado del esquema con definición y datos, identificar entorno y fecha, y verificar la restauración en PostgreSQL aislado. Conservar los identificadores de Auth ya existentes y verificar los vínculos al restaurar. No incorporar dumps al repositorio. Registrar grants, Data API, las cuatro definiciones de políticas Realtime del experimento y tareas para poder restaurarlos conscientemente.
3. Tras revisión y aprobación, ejecutar manualmente `supabase/migrations/20261212000100_archive_retired_office.sql`. Revoca acceso de API al esquema, retira solo las cuatro políticas del canal experimental exclusivo en `realtime.messages` y renombra el esquema. Las filas, la tabla compartida de Realtime y las políticas de otros módulos se conservan. Repetir el inventario. Esperado: el esquema operativo ya no existe y el archivado conserva los recuentos. La recuperación parte del backup probado o del renombrado inverso con restitución explícita de grants y exposición, según el inventario.
4. La purga de `supabase/migrations/20261212000200_purge_retired_office.sql` requiere una decisión separada. Rechaza tablas desconocidas y cualquier empresa, contacto, oportunidad, historial, evidencia, candidato o tarjeta restante. Usa `RESTRICT` en una transacción. Si el esquema tiene registros comerciales, conservarlo archivado y preparar una migración de datos aprobada. Verificar de nuevo que RSVP, Auth y otras tablas mantienen su estado. Estas migraciones son manuales y no deben activarse por un runner de despliegue.


## Sustitución y estado

El catálogo privado enlaza SC Business Suite en `/propuestas/business-suite`. El acceso de propuestas sigue siendo la primera barrera. Un propietario autorizado en el nuevo esquema accede a resumen, actividad, clientes potenciales, pipeline, seguimientos y reuniones y plantillas. El catálogo de propuestas mantiene sus propias rutas y permisos. La aplicación no expone páginas de clientes, proyectos, presupuestos o configuración pendientes.

La captación y el CRM usan el esquema independiente `business_suite`. La conexión local se puede probar con una base desechable y una simulación de Supabase en loopback. La activación real depende del inventario y los resultados del propietario, del aprovisionamiento manual del esquema, de la cuenta autorizada y del aviso de privacidad aprobado. Los registros del experimento siguen en su ubicación actual hasta que el propietario confirme su clasificación. La suite no importa registros ni pone en marcha trabajos externos.

La retirada se verificó antes de implementar el CRM. El servidor local devolvió 404 para rutas y acciones eliminadas con sesión válida. Las suites pública y privada pasaron. PostgreSQL desechable con las diez migraciones antiguas verificó archivo sin pérdida, conservación de Auth, RSVP y políticas Realtime ajenas, bloqueo de la purga con registros comerciales o una vista dependiente, y purga satisfactoria de los objetos técnicos restantes. No se encontró un worker activo ni una tarea coincidente en el crontab visible en este equipo.

La validación de la suite pasó en Chrome con un backend de pruebas en loopback conectado a PostgreSQL desechable. Se comprobaron captación confirmada, atribución, alta manual, cambio de etapa, cualificación, reunión, plantilla, acceso por rol y vínculo entre sesiones. Vista de escritorio a 1440 px y móvil a 390 px, en tema oscuro y claro. El build y las regresiones HTTP verifican las rutas públicas y privadas. ESLint conserva sus 58 advertencias preexistentes.

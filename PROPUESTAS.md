# Propuestas privadas · SC WebStudio

El catálogo privado permanece en `/propuestas`, con acceso en `/propuestas/acceso`. Actualmente no hay propuestas publicadas. Las nuevas propuestas se registran en `lib/proposals/catalog.ts`.

Construccions Germans Moya se ha extraído a un repositorio Git local independiente:

`/Users/sergiocerrillo/Desktop/SCWebStudio/Construccions Germans Moyà`

Se han trasladado su web, panel demo, componentes, motor de datos, animaciones 3D, imágenes, originales, documentación y pruebas específicas. Las rutas y los recursos de Germans Moya ya no existen en este proyecto.

El repositorio independiente incluye su propio README de arranque y `.env.example`. Conserva las rutas internas originales y la protección de acceso; su raíz lleva directamente al proyecto.

## Acceso privado de SCWebStudio

Configura `PROPOSALS_ACCESS_KEY` en `.env`. La clave se verifica en servidor. Se mantienen la sesión HMAC de ocho horas, el límite local de intentos, las cookies HttpOnly y SameSite, la protección de origen en formularios y el middleware privado de `/propuestas`.

## Verificación

```sh
npm run typecheck
npm run test:proposals
npm run build
npm run test:proposals:http
```

Las pruebas requieren Node.js 22.18 o posterior. Comprueban el acceso privado, el catálogo vacío y la ausencia de las rutas retiradas.

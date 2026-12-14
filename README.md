# SC WebStudio

Sitio corporativo Next.js App Router, con experiencias personales y un espacio de propuestas privadas. Conserva Space Grotesk, Tailwind y Framer Motion.

```sh
corepack enable
pnpm install --frozen-lockfile
pnpm dev
```

Usar pnpm 10.10.0, declarado en `package.json`. Vercel utiliza `pnpm-lock.yaml`: cualquier cambio de dependencias debe incluir su actualización con pnpm. Mantener `--frozen-lockfile` en CI.

La home y las páginas de servicios se prerenderizan. Contenido comercial: `lib/studio.ts`. Metadatos: `lib/seo.ts`. Estilos de la experiencia pública: `app/globals.css`, bajo `.studio-public` / `.studio-palette`. La captación online requiere una configuración independiente.

```sh
pnpm lint
pnpm typecheck
pnpm test:proposals
pnpm build
pnpm test:studio
pnpm test:proposals:http
```

Las suites HTTP arrancan servidores temporales en 3311 y 3310 y requieren un build previo. No envían correos ni confirmaciones reales. Usar Node 22.18 o posterior. El contacto sigue preparando un borrador de correo hasta que se configure la captación online de SC Business Suite.

- [Auditoría](docs/AUDIT.md)
- [Rediseño](docs/REDESIGN.md)
- [Animaciones](docs/ANIMATIONS.md)
- [SEO y publicación](docs/SEO.md)
- [Cambios y validación](docs/CHANGELOG.md)
- [Acceso privado](PROPUESTAS.md)
- [SC Business Suite y captación](docs/BUSINESS-SUITE.md)
- [Retirada del módulo experimental](docs/AI-OFFICE-DECOMMISSION.md)

- [Preparación para producción](docs/PRODUCTION-READINESS.md)
- [Auditoría de rendimiento y accesibilidad](docs/PERFORMANCE.md)

No publicar los archivos estáticos históricos de raíz como sustituto del build de Next. El rediseño no se ha desplegado automáticamente.

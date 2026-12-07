# SC WebStudio

Sitio corporativo Next.js App Router, con experiencias personales y un espacio de propuestas privadas. Conserva Space Grotesk, Tailwind y Framer Motion.

```sh
npm ci
npm run dev
```

La home y las páginas de servicios se prerenderizan. Contenido comercial: `lib/studio.ts`. Metadatos: `lib/seo.ts`. Estilos de la experiencia pública: `app/globals.css`, bajo `.studio-public` / `.studio-palette`. No se requieren variables nuevas para el rediseño.

```sh
npm run lint
npm run typecheck
npm run test:proposals
npm run build
npm run test:studio
npm run test:proposals:http
```

Las suites HTTP arrancan servidores temporales en 3311 y 3310 y requieren un build previo. No envían correos ni confirmaciones reales. Usar Node 22.18 o posterior. El contacto comercial prepara un borrador mailto; no hay backend de envío.

- [Auditoría](docs/AUDIT.md)
- [Rediseño](docs/REDESIGN.md)
- [Animaciones](docs/ANIMATIONS.md)
- [SEO y publicación](docs/SEO.md)
- [Cambios y validación](docs/CHANGELOG.md)
- [Acceso privado](PROPUESTAS.md)

No publicar los archivos estáticos históricos de raíz como sustituto del build de Next. El rediseño no se ha desplegado automáticamente.

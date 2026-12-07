# Paleta SC WebStudio

Cambio centrado en la petición de integrar negro, blanco y detalles rojos.

La página principal ya utiliza superficies monocromáticas, temas claro y oscuro y Space Grotesk. Se conservan el contenido, los logotipos y las animaciones existentes.

- Acento rojo: HSL(0 72% 42%) sobre fondos claros y HSL(0 84% 67%) sobre oscuros.
- Detalles: líneas de 2 px sobre los títulos de sección, enlaces interactivos, bordes de botones y el icono de envío.
- Navegación con teclado: contorno rojo visible con separación de 4 px.
- Los iconos del selector de tema pasan de ámbar/índigo a grises.
- Las reglas se limitan a `.studio-palette` en la página principal; las experiencias privadas mantienen sus estilos.

Validación: TypeScript y los cuatro tests de propuestas pasan. Build de producción completado. El comando de lint solicita configurar ESLint: no se considera validado. Pendiente revisión visual en navegador y dispositivos.

Esta nota corresponde al primer cambio de paleta. El rediseño posterior y la estrategia SEO implementada se documentan en REDESIGN.md, SEO.md y CHANGELOG.md.

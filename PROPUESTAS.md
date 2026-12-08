# Propuestas privadas · SC WebStudio

El catálogo privado permanece en `/propuestas`, con acceso en `/propuestas/acceso`. Incluye la landing visual Ryanair · Scroll to Fly en `/propuestas/ryanair`, sin lógica de reservas. El vídeo de fondo se sincroniza con todo el scroll (0–100 %), incluida la secuencia horizontal fijada. Se sirve desde `/propuestas/ryanair/avion-volando.mp4`, optimizado para búsqueda de fotogramas y sin audio. La portada del catálogo se sirve desde `/propuestas/ryanair/flight-sky.png`, también protegida por contraseña. La landing muestra directamente el primer fotograma del vídeo, sin una imagen poster independiente. Las nuevas propuestas se registran en `lib/proposals/catalog.ts`.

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

Las pruebas requieren Node.js 22.18 o posterior. Comprueban el acceso privado, el catálogo y la landing Ryanair y la ausencia de las rutas retiradas.


## Ryanair: dirección visual y vídeo

La experiencia de vídeo usa una sola secuencia horizontal: portada, un titular y seis destinos. Después del pin aparece un cierre independiente de reserva, en flujo vertical y sobre fondo azul oscuro sólido, sin vídeo detrás. El scroll vertical nativo desplaza todos los capítulos de derecha a izquierda con pausas de lectura, sin alternar secciones verticales con un carrusel horizontal. Los enlaces a capítulos navegan a posiciones de la misma línea de tiempo; los de reserva llevan a la sección independiente. Ambos admiten recarga con fragmento. Los cambios de tamaño recalculan el recorrido. Con movimiento reducido o una ventana de menos de 500 px de alto, los capítulos se muestran en flujo vertical para conservar su acceso.

Se han retirado coordenadas, indicadores de vuelo, etiquetas de capítulo, frases decorativas y el mapa secundario. Quedan titulares, destinos, precios y botones, además de las etiquetas necesarias del buscador. Las notas de maqueta y atribución se conservan para lectores de pantalla sin añadir texto visual.

Una única capa azul con opacidad constante del 48 % cubre el vídeo y queda detrás de todos los componentes. Los capítulos y navegación no tienen paneles de fondo ni desenfoques. El fondo sólido se reserva para el cierre final de reserva. El vídeo sigue dependiendo de la posición absoluta de scroll: `scrollY / (scrollHeight - innerHeight) × duration`, desde 0 % al inicio hasta 100 % al final, incluido el espacio añadido por el pin global. El buscador continúa siendo una maqueta visual sin envío de formularios ni reservas reales.

El clip actual sirve para probar la interacción, pero el avión ocupa casi todo el ancho del centro durante el despegue, vuelo y aterrizaje. Los titulares compiten con el fuselaje y las nubes detalladas. La pieza original tiene 192 fotogramas a 24 fps: más longitud de página no añade detalle temporal al vídeo.

Para una pieza final, se recomienda un vídeo concebido para esta composición: plano continuo de 12–16 segundos, avión situado en el tercio derecho y ocupando aproximadamente el 35–45 % del encuadre, mitad izquierda despejada para los mensajes, cámara estable, nubes suaves, sin cortes ni textos incrustados. Despegue inicial, crucero central y aproximación final con movimiento calmado para el bloque de reserva. Preparar encuadres de escritorio y móvil; ampliar la duración por sí solo no resuelve los conflictos de composición. La entrega web debe conservar un peso moderado y fotogramas clave frecuentes para permitir búsquedas fluidas en ambos sentidos.

No se ha generado ni sustituido el vídeo original. La mejora actual permite revisar la jerarquía antes de producir otra pieza.

Para compilar y probar en una salida independiente del servidor de desarrollo:

```sh
SC_NEXT_DIST_DIR=.next-ryanair-review npm run build
SC_NEXT_DIST_DIR=.next-ryanair-review npm run test:proposals:http
```

## Mercadona · Lo bueno de cada día

Integrada en el catálogo en `/propuestas/mercadona`. La portada muestra `hero.mp4` desde el primer fotograma hasta que la fruta queda suspendida tras la explosión. Le siguen el relato de cesta, los frescos, las categorías y el manifiesto de marca. Después, el mismo vídeo se retoma en el segundo 3,5 para mostrar cómo se reúne la fruta en la cesta antes del cierre de compra online. Las transiciones responden al desplazamiento en ambos sentidos.

Titulares: «Abre el apetito», «El color del sabor», «Se te va a antojar todo», «Qué bien elegir bien» y «Llena tu cesta. Estrena tu día». La compra es una maqueta visual sin envío ni servicios adicionales. En móvil se conserva el encuadre completo de la cesta. Con movimiento reducido se muestra la portada estática y las secciones en flujo vertical; el recorrido horizontal se desactiva también en ventanas bajas. Los estilos del original se limitan a `.mc-landings` para evitar cambios en otras propuestas.

Los recursos se sirven bajo `/propuestas/mercadona/`, protegidos por el acceso privado existente. Las versiones web de ambos vídeos usan faststart, fotogramas clave frecuentes y prescinden del audio para facilitar la reproducción controlada por el desplazamiento. El original en `Mercadona/` se conserva como referencia y se excluye del compilador, igual que `Ryanair/`.

## Renfe · Créditos de fotografía

- Madrid, *Gran Via, Madrid*, Nicolas Vigier, [CC0](https://commons.wikimedia.org/wiki/File:Gran_Via,_Madrid.jpg).
- Sevilla, *Plaza de España, Sevilla*, Wzwz, [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Plaza_de_Espa%C3%B1a,_Sevilla.jpg).
- Málaga, *Vista de Málaga desde Gibralfaro*, NACLE, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). [Original](https://commons.wikimedia.org/wiki/File:Vista_gibralfaro_malaga.jpg). JPEG recomprimido y encuadrado al llenar la ventana o la pantalla.

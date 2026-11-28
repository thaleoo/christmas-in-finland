# Informe final — Christmas in Finland

## Qué se construyó
Un micrositio interactivo de una sola página con 8 capítulos: invierno, temporada, tradiciones, comida, Nochebuena, Joulupukki y Laponia, regalos y final. Se puede navegar libremente desde el menú "Chapters" o desde la columna de luces a la derecha, y también avanzando con el scroll.

Los seis integrantes hablan cuatro veces cada uno: son 24 líneas en total, más el saludo final en grupo. Cada intervención muestra el nombre, el número de hablante, un color propio y la transcripción. Al final hay una tabla de participación y una sección de fuentes.

## Decisiones de diseño
- **Concepto: la luz frente a la oscuridad.** La Navidad finlandesa se cuenta como una respuesta a la noche larga. Cada capítulo que se visita enciende una luz en la barra de progreso, y el sitio termina encendiendo una vela por cada integrante.
- **Paleta:** azules de medianoche con ámbar de vela. El capítulo de Laponia es claro, como la nieve, para romper el ritmo. El de comida usa un fondo cálido de madera.
- **Tipografía:** Fraunces para los títulos (una serif editorial y cálida) y Hanken Grotesk para el texto. Las dos fuentes van incluidas en el proyecto, así que el sitio funciona sin internet en el salón.
- **Una interacción distinta por capítulo:**
  - Un reloj de luz diurna que compara Helsinki y Laponia.
  - Una guirnalda de fechas.
  - Tradiciones con ilustraciones y el juego de "encuentra la almendra".
  - Una mesa Joulupöytä con platos que se pueden seleccionar.
  - Un cielo de Nochebuena que cambia de la mañana a la noche con el scroll.
  - Un mapa de Finlandia que separa el folclore de los lugares reales.
  - Las velas finales.
- **Ilustraciones en vez de fotos:** todas las imágenes son dibujos vectoriales originales. El entorno de trabajo no podía descargar fotos, y verificar la licencia de cada foto habría quedado pendiente. Así no hay problemas de derechos y el estilo es coherente. Si quieren fotos, se pueden agregar después.
- **Datos verificados:** el contenido sale del PDF del equipo. Se contrastaron fuentes oficiales para la Paz Navideña (Brinkkala desde 1886), las velas en los cementerios, Rovaniemi (1985) y el mercado de 2026. Korvatunturi y los espíritus de la sauna aparecen marcados como folclore.

## Tecnología
Astro 7, TypeScript y CSS propio con variables, sin frameworks de interfaz. Los iconos son de Lucide y se insertan al compilar, sin JavaScript extra. El contorno del mapa viene de Natural Earth, que es de dominio público. El sitio es 100 % estático y compatible con GitHub Pages.

## Cómo agregar los audios
Cada persona graba sus líneas como `line-XX.mp3` (por ejemplo, `line-07.mp3`). Los archivos se ponen en `public/audio/`, y después se ejecuta `npm run build` o se reinicia `npm run dev`. La lista de quién dice qué está en `public/audio/README.txt`.

## Cómo cambiar nombres o el reparto
- Nombres: `src/data/speakers.ts`.
- Quién dice cada línea: el campo `speaker:` en `src/data/narration.ts`.
- La tabla de participación se actualiza sola.

## Cómo ejecutarlo
`npm install`, luego `npm run dev`, y abrir http://localhost:4321/christmas-in-finland/

## Cómo publicarlo
Hay que subir el proyecto a un repositorio de GitHub llamado `christmas-in-finland` y activar Settings → Pages → Source: GitHub Actions. Después, cada push a `main` publica el sitio. Los pasos completos están en el README.

## Qué se probó
Se probó en Chrome, en escritorio (1440 px) y en móvil (390 px). Se revisaron estos puntos:
- El sitio carga sin errores en la consola.
- No hay enlaces internos rotos.
- Funciona la reproducción y la cola de "Play chapter". Se probó con dos tonos de prueba que ya se borraron.
- Las líneas sin audio muestran su transcripción.
- Funcionan el teclado en las pestañas, el menú (incluida la tecla Esc), la almendra, los platos, el mapa, el cielo de Nochebuena y las velas.
- La nieve se puede apagar, y el modo de movimiento reducido desactiva la nieve y las animaciones.

## Qué no se probó
- Safari y Firefox.
- La publicación real en GitHub Pages.
- Grabaciones reales de los integrantes, porque todavía no existen.

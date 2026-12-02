# Portafolio — instrucciones para Claude

Portafolio personal de Julián Andrés Caracas. Next.js 15 (App Router) con `output: 'export'`,
TypeScript y Tailwind. Se despliega a GitHub Pages en cada push a `main`
(`.github/workflows/deploy.yml`) y se sirve en https://juliancaracas.dev.

## Dónde vive cada cosa

- Todo el contenido: `lib/constants.ts`. Cada texto visible es `{ es, en }` (`LocalizedString`).
- Textos de la interfaz: `lib/i18n/translations.ts` (objetos `es` y `en` con las mismas claves).
- Archivos estáticos: `public/` (CV en `public/CVs/`, certificados en `public/certificate-files/`).
- Casos de estudio: `app/projects/[slug]/page.tsx` genera una página por cada `projects[].slug`.
- Capturas y videos de demo de cada proyecto: `public/project-images/<slug>/`, listados en
  `projects[].media`. Los repos privados se describen sin enlace al código.

## Reglas

- **No inventes datos personales.** Métricas, clientes, fechas, cifras y logros solo los aporta
  Julián. Los huecos se marcan `[AÑADIR: ...]` (es) / `[ADD: ...]` (en); no los rellenes
  con suposiciones. Van solo en el campo `pending` de cada proyecto, que no se muestra: en
  cualquier otro campo los vería el visitante.
- **Paridad ES/EN.** Si cambias un texto en un idioma, cambia el otro en el mismo commit.
  El español es el idioma fuente.
- Las rutas a `public/` se escriben empezando por `/` y deben existir en disco.
- No añadas dependencias de runtime sin pedirlo: el rediseño retiró Three.js, Vanta,
  Framer Motion y Radix a propósito. La única librería de animación es `motion`
  (import `motion/react`), aprobada por Julián; todo lo demás es CSS.
- El visitante puede cambiar el color principal. `lib/accent.ts` lo ajusta a cada tema
  (`DEFAULT_ACCENT` es el de la primera visita) y el resto de la paleta se mezcla con él en
  `app/globals.css` (oscuro en `:root` y `[data-theme='dark']`, claro en
  `[data-theme='light']`). Oscuro es el tema de la primera visita. El texto sobre el color
  principal usa `text-on-accent`. Si cambias una mezcla, mide el contraste con varios colores en
  los dos temas, incluidos negro, blanco, gris y azul oscuro: 4,5:1 el texto y 3:1 los iconos.
- Sigue el **sistema de diseño** de abajo: no pongas valores sueltos en un componente.
- **Privacidad.** Julián decidió publicar sus certificados tal cual. Nunca escribas su número de
  documento en el código, los textos ni los mensajes. AssetControl no nombra a la clínica del
  piloto, tampoco en las capturas: los originales están en `.originales/`, fuera de git.
- Sin efectos que sigan al cursor ni textos que expliquen cómo usar la página ("pasa el cursor
  por…", "toca para…"). Si algo necesita instrucciones, cambia el diseño.
- Respeta `prefers-reduced-motion` en cualquier animación.
- Verificación mínima antes de dar algo por terminado: `npx tsc --noEmit`, `npm run check` y
  `npm run build`. El build rompe el servidor de desarrollo si está abierto: no lo ejecutes
  con el puerto 3000 ocupado.
- No hagas commit ni push a `main` sin que Julián lo pida: `main` despliega a producción.

## Sistema de diseño

Cada cosa se define una sola vez. Si hace falta un valor nuevo, se añade en su sitio y se usa
desde ahí. `npm run check` avisa de lo que se salga.

| Qué | Regla |
| --- | --- |
| Colores | `canvas`, `surface`, `line`, `fg`, `muted`, `soft`, `accent` y `on-accent`. Nada más |
| Color del texto | `fg` títulos y párrafos, `muted` entradillas y notas cortas, `soft` datos (`label`) |
| Color principal (`accent`) | La opción activa, el botón principal, el cargo, el estado de un proyecto, los nodos y el cursor. No decora |
| Franjas | `band` intercambia los dos tonos de fondo; lo que lleva dentro se adapta solo. La usan el encabezado, Experiencia, Formación y el texto de un proyecto |
| Texto | `text-xs` (12), `text-sm` (14), `text-base` (16) y `text-lg` (18) |
| Títulos | `title-1` página, `role` cargo, `headline` frase del inicio, `title-2` sección, `title-3` elemento, `statement` párrafo destacado |
| Fuentes | Inter para títulos y texto. JetBrains Mono para datos (`label`), menú, etiquetas, texto que se escribe (`typed.tsx`) y nombres de proyecto (`project-name`) |
| Pesos | 400 texto, 500 elementos y botones, 700 títulos grandes |
| Radios | `rounded-sm` (4 px) controles e imágenes, `rounded` (6 px) paneles, `rounded-full` nodos |
| Bordes | 1 px de color `line`. Sin sombras |
| Espacio | La escala de Tailwind. El de cada sección lo pone `Section` |
| Ancho de lectura | `max-w-prose`; los títulos de sección, `max-w-4xl` |
| Rejilla | 12 columnas (`grid-12`, `row`). En una fila, el dato ocupa 3 y el contenido 9 |
| Encabezado | `site-header.tsx`, siempre en una sola línea: 64 px desde `lg` y 56 px antes. Lo fijo o pegajoso usa `--bar` o `sticky-col`. La marca y la ruta ocupan el espacio libre, para que el menú no se mueva; entre 1024 y 1279 px la ruta no cabe. Si cambia un enlace o un control, hay que medirlo en ES y EN a 1024, 1280 y 1440 px con la ruta más larga (a 1280 sobran 4 px) |
| Menú (antes de `lg`) | Se despliega desde el encabezado y mide lo que su contenido: nunca a pantalla completa. Enlaces en dos columnas, controles en una fila y los colores solo al pulsar el círculo |
| Índice de un proyecto | `page-index.tsx`, a la derecha del texto desde `lg`, sin fondo ni borde; antes, en el menú. Nunca en el encabezado |
| Iconos de tecnologías | `TechIcon`; las etiquetas (`Chips`) ya lo llevan. Se añaden en `scripts/build-icons.mjs`, no a mano |
| Controles | `btn` de 48 px; `btn btn-sm`, `icon-btn` y `field` de 40 px; `toggle`, de 40 px o más si su texto ocupa dos líneas |
| Movimiento | Responde a una acción. Por su cuenta, y una sola vez: la línea de la ruta y el comando al cargar, y la línea del flujo al aparecer. Lo único continuo, a petición de Julián, es el cargo (`role-line.tsx`): se puede pausar con el `>` y se detiene solo cuando no se ve. Cualquier otro movimiento de más de 5 s necesita también una forma de pausarlo. El cursor parpadea 4 s con cada texto |

Componentes que hay que reutilizar antes de crear otro:

- `primitives.tsx`: `PageHead` (cabecera de página), `Section`, `Row`, `Facts` (datos en
  columnas), `Chips` (etiquetas con icono; `large` en el stack), `Comment` (`/* … */`) y `Parts`
  (todo texto con datos separados por ` · `).
- `picker.tsx`: elegir una opción y ver su contenido (decisiones, áreas, emisores). Donde se vean
  + y −, tienen que abrir y cerrar. Con el panel al lado no hay + ni − y siempre queda una abierta.
- `route.tsx` y `flow.tsx`: la ruta, con y sin elegir pasos.
- `project-cover.tsx`: toda captura de proyecto va en `MediaFrame` o `ProjectCover`.
- `project-summary.tsx`: el resumen de un proyecto.
- `site-header.tsx`: el encabezado de todas las páginas. Sus enlaces usan `nav-link`.
- `back-to-top.tsx`: el botón «Ir arriba» de todas las páginas; lo pone el pie. Va en la esquina
  inferior derecha de la **ventana**, no del contenido. Desde `xl` cabe en el margen sin tapar el
  texto; antes se oculta al leer hacia abajo.
- `typed.tsx`: todo texto con efecto de terminal. Es un efecto: el sitio no lleva una terminal.
- `accent-picker.tsx`: las opciones de color, en el encabezado y en el menú.
- `icons.tsx`: los iconos de la interfaz, con el mismo trazo. `tech-icon.tsx`: los de tecnologías.
- `copyText` (`lib/clipboard.ts`): para copiar cualquier texto.

Las listas tienen que servir igual con pocos elementos que con muchos: prueba con 1 y con 40.

## Mantenimiento con agentes

Los agentes de `.claude/agents/` auditan el sitio y `editor-portafolio` aplica los cambios.
`documentador-proyectos` lee el repositorio de un proyecto y escribe su caso de estudio.
`revisor-navegador` prueba el sitio en un Chrome real con el servidor `chrome-devtools` de
`.mcp.json` (interacciones, consola, red, responsive, Lighthouse, rendimiento).
El workflow `mantener-portafolio` (`.claude/workflows/`) los coordina.

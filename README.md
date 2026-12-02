# Portafolio — Julián Andrés Caracas

Portafolio web personal de **Julián Andrés Caracas**, Ingeniero de Sistemas y desarrollador de software. Sitio bilingüe (ES/EN) con casos de estudio de sus proyectos, experiencia, habilidades, formación, certificados y contacto.

## Enlaces

- **Sitio:** [juliancaracas.dev](https://juliancaracas.dev)
- **GitHub:** [julianandrescaracas0623](https://github.com/julianandrescaracas0623)
- **LinkedIn:** [Julián Andrés Caracas Sánchez](https://www.linkedin.com/in/julianandrescaracas/)
- **Email:** andrescaracas0623@gmail.com
- **WhatsApp:** [+57 304 343 2942](https://wa.me/573043432942)

## Características

- Portada de una sola página, con las pruebas primero: Inicio → Proyectos → Sobre mí → Experiencia → Habilidades → Formación y certificados → Contacto
- Encabezado fijo de una línea con la sección actual marcada, buscador, idioma, tema, color y CV; por debajo de 1024 px, un menú que se despliega desde el encabezado y deja ver la página
- **Efecto de terminal:** el comando se escribe al entrar y el cargo se escribe y se borra para alternar con los enfoques (el `>` lo pausa); cada capa de la ruta escribe su comando y el encabezado escribe dónde estás (`~/proyectos`, `~/assetcontrol/stack`)
- Interfaz bilingüe (español / inglés) y tema oscuro / claro. La primera visita abre en oscuro
- **Color a elección:** ocho colores o cualquier otro. Cambia toda la paleta y se ajusta para que el texto se lea bien en los dos temas
- El idioma, el tema y el color se guardan en el navegador; el tema y el color se aplican sin parpadeo
- **La ruta** (interfaz → API → datos → despliegue): al elegir una capa, la línea avanza hasta ella y muestra sus tecnologías con enlaces a los proyectos y puestos donde se usaron
- Proyectos en una pila de carpetas con pestañas: se pasa con un clic en cada mitad, arrastrando, con las pestañas o con las flechas del teclado
- Iconos a color de cada tecnología en las tarjetas, el stack, la experiencia, la ruta y las habilidades
- Matriz de habilidades: cada nodo enlaza al proyecto, puesto o certificado que la respalda, y se puede dejar a la vista solo una de esas columnas
- Certificados agrupados por emisor, con el diploma elegido en grande y visor del PDF. Cada emisor se abre con + y se cierra con −. `#certificado-<id>` abre uno en concreto
- Caso de estudio por proyecto en `/projects/<slug>`: galería con visor, problema y objetivo, decisiones técnicas, flujo, arquitectura (si la tiene), stack y siguiente proyecto. Su índice va al lado del texto, sin panel, y en pantallas pequeñas, en el menú
- Contacto con Gmail, con el destinatario y el asunto puestos
- Buscador (Ctrl/⌘ + K): al abrirse muestra las secciones. Al escribir también encuentra proyectos y acciones, como descargar el CV, copiar el correo o cambiar el idioma o el tema
- Todo el movimiento respeta `prefers-reduced-motion`; el HTML estático sigue siendo legible sin JavaScript
- Exportación estática (`output: 'export'`) servida en GitHub Pages con dominio propio

## Stack tecnológico

- **Framework:** Next.js 15 (App Router)
- **Lenguaje:** TypeScript
- **Estilos:** Tailwind CSS, sin librería de componentes; colores como variables CSS (`app/globals.css`)
- **Animación:** [`motion`](https://motion.dev) (`motion/react`), con `MotionConfig reducedMotion="user"`
- **Tipografías:** Inter y JetBrains Mono vía `next/font`
- **Iconos de tecnologías:** [Simple Icons](https://simpleicons.org) (CC0) y [Devicon](https://devicon.dev) (MIT), en un solo archivo SVG. Los logotipos son marcas de sus dueños

Dependencias de runtime: React, Next, `motion`, `clsx` y `tailwind-merge`. El rediseño retiró Three.js, Vanta, Framer Motion, Radix UI y shadcn/ui.

## Inicio rápido

### Requisitos

- Node.js 18+
- npm

### Instalación

```bash
git clone https://github.com/julianandrescaracas0623/portafolio.git
cd portafolio
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en el navegador.

### Scripts disponibles

| Comando         | Descripción                            |
| --------------- | -------------------------------------- |
| `npm run dev`   | Servidor de desarrollo                 |
| `npm run build` | Build de producción (exporta a `out/`) |
| `npm run start` | Servidor de producción                 |
| `npm run lint`  | Ejecutar ESLint                        |
| `npm run check` | Comprobar las reglas del sitio         |
| `node scripts/build-icons.mjs` | Volver a generar los iconos (Node.js 22.18 o superior) |

Verificación mínima antes de publicar: `npx tsc --noEmit`, `npm run check` y `npm run build`. El build
rompe el servidor de desarrollo si está abierto: ciérralo antes.

`npm run check` (`scripts/check-site.mjs`) avisa si un componente usa un color, un tamaño o un espacio
fuera del sistema de diseño, si un texto falta en un idioma o ya no se usa, si una ruta de
`lib/constants.ts` no existe en `public/`, si quedó a la vista un `[AÑADIR: ...]` y si falta el
dibujo de un icono.

## Sistema de diseño

Cada cosa se define una sola vez:

- **Escalas cerradas** en `tailwind.config.ts`: colores, tamaños de letra, pesos y radios. Una clase con
  nombre que no esté ahí, como `text-xl` o `bg-gray-900`, no existe.
- **Colores** en dos archivos. `lib/accent.ts` ajusta el color principal a cada tema y
  `app/globals.css` obtiene de él los demás.
- **Piezas comunes** en `app/globals.css`: títulos, etiquetas, botones, campos, paneles, franjas, nodos
  y la rejilla de 12 columnas.
- **Componentes comunes** en `components/site/`: `primitives.tsx`, `picker.tsx`, `flow.tsx`,
  `project-summary.tsx`, `typed.tsx`, `tech-icon.tsx` e `icons.tsx`.

Las reglas completas están en `CLAUDE.md`.

## Personalización

La mayor parte del contenido se configura en un solo archivo:

| Qué editar                                      | Archivo / carpeta                       |
| ----------------------------------------------- | --------------------------------------- |
| Perfil, experiencia, proyectos, formación       | `lib/constants.ts`                      |
| Textos de la interfaz                           | `lib/i18n/translations.ts`              |
| CV en PDF                                       | `public/CVs/`                           |
| PDFs de certificados                            | `public/certificate-files/`             |
| Imágenes de certificados y avatar               | `public/images/`                        |
| Capturas y videos de cada proyecto              | `public/project-images/<slug>/`         |
| Color inicial del sitio y colores del selector  | `lib/accent.ts` (`DEFAULT_ACCENT`)      |
| Iconos de las tecnologías                       | `scripts/build-icons.mjs`               |
| Nombres de colores, tamaños, pesos y radios     | `tailwind.config.ts`                    |
| Valores de cada tema y piezas comunes           | `app/globals.css`                       |

Todo el contenido del sitio vive en `lib/constants.ts`. Cada texto visible es un objeto `{ es, en }`,
así que añadir o corregir información no requiere tocar los componentes. Los casos de estudio se
escriben a partir del README de cada repositorio en GitHub.

### Contenido pendiente

Los datos que faltan están marcados con `[AÑADIR: ...]` (y `[ADD: ...]` en inglés) en el campo
`pending` de cada proyecto, en `lib/constants.ts`. Es una nota interna que no se muestra en el sitio.
Son datos que solo Julián puede aportar: métricas de uso de cada proyecto tras su piloto o adopción,
el resultado de la sustentación del trabajo de grado y alguna justificación técnica.

### Añadir un certificado

Antes, revisa qué datos personales muestra el documento: cualquiera podrá verlo, y seguirá en el
historial de git aunque después se borre.

1. Guarda el PDF en `public/certificate-files/nombre.pdf`
2. (Opcional) Guarda una imagen del diploma en `public/images/nombre.jpg`
3. Agrega la entrada en el array `certificates` de `lib/constants.ts`:

```typescript
{
  id: 'institucion-curso',           // único: se usa en el enlace #certificado-<id>
  title: { es: 'Nombre del curso', en: 'Course name' },
  issuer: 'Institución',
  pdf: '/certificate-files/nombre.pdf',
  thumbnail: '/images/nombre.jpg',   // opcional
  year: '2026',                      // opcional, solo si se conoce
  hours: 40,                         // opcional, solo si se conoce
  credentialUrl: 'https://…',        // opcional
  skills: ['PHP'],                   // opcional: habilidades que respalda, como en skillGroups
}
```

El certificado aparece en el grupo de su emisor. Si el emisor es nuevo, se crea su grupo. Escribe
`issuer` igual en todos los certificados de una misma entidad.

### Enlazar una habilidad con sus pruebas

Cada habilidad de `skillGroups` se enlaza sola con los proyectos y puestos que la tienen en sus
etiquetas, y con los certificados que la incluyen en `skills`. Cuando haga falta algo más, en
`lib/constants.ts` hay dos listas:

- `skillAliases`: la misma tecnología escrita de otra forma (`Microsoft SQL Server` → `SQL Server`).
- `skillEvidence`: una habilidad usada en un proyecto que no aparece en sus etiquetas. Solo entra lo que
  se puede señalar en su repositorio.

Una habilidad sin pruebas se muestra como etiqueta, sin enlace. Si un nombre o un proyecto de estas
listas no existe, el build falla y dice cuál es.

Para que un puesto enlace a un caso de estudio, añade su slug en `projects` de esa experiencia.

### Añadir el icono de una tecnología

1. En `scripts/build-icons.mjs`, añade una línea con el nombre del icono en
   [simpleicons.org](https://simpleicons.org) y las etiquetas que lo usan, escritas como en `constants.ts`
2. Ejecuta `node scripts/build-icons.mjs` y sube los archivos que cambien en `lib/` y `public/icons/`

Sin ese paso no falla nada: en el stack de un proyecto, la tecnología lleva el icono general de código.

### Añadir capturas a un proyecto

Antes de guardarlas, revisa que no muestren datos de clientes. Los originales con datos que no se
publican van en `.originales/`, que git ignora: todo lo que está en `public/` se publica.

1. Guarda las imágenes en `public/project-images/<slug>/` con nombres en kebab-case
2. Lístalas en `projects[].media` con `width`, `height`, `alt` y `caption` en los dos idiomas
3. La primera pieza se convierte en la portada del proyecto. Si ya es una portada compuesta, márcala con `kind: 'cover'`; si es una captura, el sitio compone la portada con ella

## Estructura del proyecto

```
app/
  page.tsx                   # Portada de una página
  projects/[slug]/page.tsx   # Caso de estudio por proyecto (export estático)
  not-found.tsx, layout.tsx, globals.css
components/
  providers.tsx              # Tema, idioma y MotionConfig
  theme-provider.tsx         # Tema claro / oscuro y color principal
  language-provider.tsx      # Contexto ES/EN
  site/
    primitives.tsx           # PageHead, Section, Row, Facts, Chips
    icons.tsx                # Iconos de la interfaz
    tech-icon.tsx            # Icono de una tecnología, con el color de su marca
    typed.tsx                # Efecto de terminal
    role-line.tsx            # El cargo, que alterna con los enfoques
    picker.tsx               # Lista de opciones con un panel abierto
    site-header.tsx          # Encabezado y menú
    command-palette.tsx      # Buscador (Ctrl/⌘ + K)
    language-toggle.tsx, theme-toggle.tsx, accent-picker.tsx
    hero.tsx, route.tsx      # Inicio y la ruta
    projects.tsx             # Pila de carpetas
    project-summary.tsx      # Resumen de un proyecto: carpeta y "siguiente proyecto"
    project-cover.tsx        # Marco común de las capturas
    about.tsx, experience.tsx, skills.tsx
    education.tsx, certificates.tsx, certificate-dialog.tsx
    contact.tsx, site-footer.tsx
    project-detail.tsx       # Plantilla del caso de estudio
    page-index.tsx           # Índice del caso, al lado del texto
    project-gallery.tsx, lightbox.tsx
    flow.tsx                 # La ruta sin elegir pasos: flujo y arquitectura
    not-found-content.tsx
lib/
  constants.ts               # Todo el contenido del sitio
  skills-index.ts            # Relación habilidad ↔ proyectos, puestos y certificados
  accent.ts, color.ts        # Color principal y cálculo del contraste
  tech-icons.ts              # Icono y color de cada tecnología (generado)
  certificates.ts, clipboard.ts
  hooks/                     # Sección activa, ancho de pantalla y opción fija al abrirse
  i18n/                      # Traducciones y utilidades ES/EN
public/                      # Imágenes, capturas, PDFs y CV
scripts/
  check-site.mjs             # Comprobación de las reglas del sitio
  build-icons.mjs            # Genera los iconos de las tecnologías
```

## Despliegue

**Sitio en vivo:** [https://juliancaracas.dev](https://juliancaracas.dev)

El despliegue es automático con GitHub Actions (`.github/workflows/deploy.yml`) en cada push a `main`:
el workflow ejecuta `npm run build` y publica `out/` en GitHub Pages, que sirve el sitio en la raíz del
dominio propio (`public/CNAME`).

### Configuración inicial (una sola vez)

1. Sube el código a [github.com/julianandrescaracas0623/portafolio](https://github.com/julianandrescaracas0623/portafolio)
2. Ve a **Settings → Pages**
3. En **Build and deployment → Source**, selecciona **GitHub Actions**
4. En **Custom domain**, configura `juliancaracas.dev`

### Entorno del workflow

| Componente | Versión        |
| ---------- | -------------- |
| Runner     | `ubuntu-24.04` |
| Node.js    | `22` (LTS)     |

### Otros hosts

`npm run build` genera archivos estáticos en `out/`, que sirven tal cual en Vercel, Netlify o cualquier
servidor estático. Si el sitio se publicara bajo una subruta, `GITHUB_PAGES=true npm run build` aplica
el `basePath` `/portafolio`.

## Créditos

Las primeras versiones de este portafolio partieron de la plantilla
[Engineering Student Portfolio](https://github.com/niladri-1/Engineering_Student_Portfolio) de
**Niladri Chatterjee**, licenciada bajo [MIT License](https://opensource.org/licenses/MIT).
El rediseño actual es original y ya no conserva código de esa plantilla.

## Licencia

El diseño, el código y el contenido de este repositorio pertenecen a Julián Andrés Caracas.

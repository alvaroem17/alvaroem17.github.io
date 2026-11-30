---
name: Álvaro Estévez · Portfolio
description: Pizarra de clase a mitad de lección / A classroom whiteboard mid-lesson
colors:
  board: "#f6f7f4"
  paper: "#ffffff"
  note: "#fbe27a"
  note-edge: "#e9c94f"
  frame: "#c4c8cd"
  frame-hi: "#eceef0"
  frame-lo: "#8e949b"
  ink: "#1b1d21"
  ink-soft: "#4a4f57"
  blue: "#1f4fd1"
  green: "#17804a"
  red: "#c9302a"
typography:
  display:
    fontFamily: "Kalam, Comic Neue, cursive"
    fontSize: "clamp(3.5rem, 8vw, 6rem)"
    fontWeight: 700
    lineHeight: 0.95
    letterSpacing: "-0.01em"
  headline:
    fontFamily: "Kalam, Comic Neue, cursive"
    fontSize: "clamp(2.25rem, 4.5vw, 3.25rem)"
    fontWeight: 700
    lineHeight: 1.1
  title:
    fontFamily: "Kalam, Comic Neue, cursive"
    fontSize: "1.75rem"
    fontWeight: 700
    lineHeight: 1.1
  annotation:
    fontFamily: "Kalam, Comic Neue, cursive"
    fontSize: "1.2rem"
    fontWeight: 400
    lineHeight: 1.3
  body:
    fontFamily: "Atkinson Hyperlegible Next, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  body-lead:
    fontFamily: "Atkinson Hyperlegible Next, system-ui, sans-serif"
    fontSize: "1.15rem"
    fontWeight: 400
    lineHeight: 1.6
  entry-title:
    fontFamily: "Atkinson Hyperlegible Next, system-ui, sans-serif"
    fontSize: "1.15rem"
    fontWeight: 700
    lineHeight: 1.3
  label:
    fontFamily: "Atkinson Hyperlegible Next, system-ui, sans-serif"
    fontSize: "0.95rem"
    fontWeight: 600
    lineHeight: 1.6
rounded:
  note: "2px"
  card: "3px"
  focus: "4px"
  magnet: "50%"
spacing:
  s1: "0.5rem"
  s2: "1rem"
  s3: "1.5rem"
  s4: "2.5rem"
  s5: "4rem"
  s6: "6rem"
  rail-h: "3.5rem"
  frame-w: "14px"
components:
  magnet-card-primary:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.red}"
    typography: "{typography.title}"
    rounded: "{rounded.card}"
    padding: "1.5rem 1.5rem 1rem"
  magnet-card:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.title}"
    rounded: "{rounded.card}"
    padding: "1.5rem 1.5rem 1rem"
  sticky-note:
    backgroundColor: "{colors.note}"
    textColor: "{colors.ink}"
    rounded: "{rounded.note}"
    padding: "2.5rem 1.5rem 1.5rem"
  rail-nav-link:
    backgroundColor: "{colors.frame}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    padding: "0.5rem 0"
  rail-nav-link-hover:
    textColor: "{colors.blue}"
  section-title:
    textColor: "{colors.ink}"
    typography: "{typography.headline}"
  contact-email:
    textColor: "{colors.ink}"
    typography: "{typography.headline}"
  contact-email-hover:
    textColor: "{colors.red}"
  board:
    backgroundColor: "{colors.board}"
    textColor: "{colors.ink}"
    padding: "6rem clamp(1.5rem, 5vw, 4rem) 4rem"
---

# Design System: Álvaro Estévez · Portfolio

> Fuente normativa: los tokens de `src/styles/global.css`. Este documento describe lo que el código construido hace, no lo que se planeó.
> Normative source: the tokens in `src/styles/global.css`. This document describes what the built code does, not what was planned.

## Overview

**Creative North Star: "La pizarra a mitad de lección / The Whiteboard Mid-Lesson"**

ES: El sitio es una pizarra blanca dentro de un marco de aluminio, escrita por alguien que enseña lo que construye. El fondo es melamina blanca casi neutra; el marco y la bandeja son aluminio cepillado hecho con degradados; la paleta entera son cuatro rotuladores (negro, azul, verde, rojo), imanes redondos y post-its amarillos. Los títulos y anotaciones van a mano con rotulador (Kalam); el cuerpo va en una sans hiperlegible (Atkinson Hyperlegible Next). El trazo de rotulador se dibuja solo, una vez, al entrar cada parte en pantalla.

EN: The site is a whiteboard inside an aluminium frame, written by someone who teaches what he builds. The ground is near-neutral white melamine; the frame and tray are brushed aluminium built from gradients; the whole palette is four markers (black, blue, green, red), round magnets and yellow sticky notes. Titles and annotations are hand-lettered in marker (Kalam); body copy is set in a hyper-legible sans (Atkinson Hyperlegible Next). Marker strokes draw themselves, once, as each part of the board enters view.

ES: Densidad media, calmada, de aula. Se rechaza el portfolio oscuro de desarrollador con acentos neón y el hero partido con foto y dos botones.
EN: Medium density, calm, classroom-paced. It rejects the dark dev portfolio with neon accents and the split hero with a photo plus two buttons.

**Key Characteristics:**
- Marco de aluminio en los laterales, raíl superior y bandeja inferior / Aluminium frame on the sides, top rail and bottom tray.
- Cuatro tintas con significado fijo / Four inks with fixed meaning.
- Mano (Kalam) para titular y anotar, sans legible para leer / Hand (Kalam) to title and annotate, legible sans to read.
- Papel físico con sombra suave y leve giro (tarjetas imantadas, post-its) / Physical paper with soft shadow and slight rotation (magnet cards, sticky notes).
- Trazos SVG que se dibujan una vez al entrar en vista / SVG strokes that draw once on entering view.

## Colors

ES: Una superficie blanca de pizarra rodeada de aluminio, escrita con cuatro rotuladores cuyo color siempre significa lo mismo.
EN: A white board surface framed in aluminium, written with four markers whose colour always means the same thing.

### Primary
- **Rotulador azul / Blue Marker** (`blue`): código y enlaces. Color de `a`, subrayado dibujado de cada título de sección, títulos de servicios y grupos del Stack, cajas Cliente/API/Datos del diagrama, línea y puntos de la trayectoria laboral, anillo de foco de teclado, cursor y selección (al 18 %). / Code and links. Colour of `a`, the drawn underline under every section title, service and Stack group headings, the Client/API/Data boxes in the diagram, the work timeline rule and dots, the keyboard focus ring, caret and selection (at 18%).

### Secondary
- **Rotulador verde / Green Marker** (`green`): sistemas e infraestructura. Caja del servidor Linux/Docker en el diagrama, anotación «mi base: sistemas en red», línea de Formación, grupo «Sistemas» del Stack, pin de ubicación, anotación «aquí también di clase». / Systems and infrastructure. The Linux/Docker server box in the diagram, the "mi base" annotation, the Education timeline, the "Sistemas" Stack group, the location pin, the "aquí también di clase" note.

### Tertiary
- **Rotulador rojo / Red Marker** (`red`): punto de atención y acción principal. Doble subrayado del nombre, subrayado del enlace activo del raíl, imán y título de «Escríbeme», subrayado y hover del email de contacto. / Point of attention and the primary action. The name's double underline, the active rail link underline, the "Escríbeme" magnet and title, the contact email underline and hover.
- **Post-it / Sticky Note** (`note`, `note-edge`): fondo de las notas de proyecto únicamente. / Project notes only.

### Neutral
- **Melamina / Board White** (`board`): superficie de la pizarra (`main`). / The board surface.
- **Papel / Paper** (`paper`): tarjetas imantadas y enlace de salto. / Magnet cards and the skip link.
- **Aluminio / Aluminium** (`frame`, `frame-hi`, `frame-lo`): marco lateral, raíl, bandeja, barra de scroll, `theme-color`. `frame-lo` es también el borde interior de la pizarra. / Side frame, rail, tray, scrollbar, `theme-color`. `frame-lo` is also the board's inner edge.
- **Rotulador negro / Black Marker** (`ink`): texto, estructura (reglas de la tabla de servicios), flecha de anotación del diagrama. / Text, structure (the services table rules), the diagram's annotation arrow.
- **Tinta suave / Soft Ink** (`ink-soft`): metadatos, entradilla del hero, textos secundarios, pie. / Metadata, hero lead, secondary text, footer.

### Named Rules
**The Four Markers Rule. / Regla de los cuatro rotuladores.** Negro = estructura, azul = código y enlaces, verde = sistemas, rojo = atención y acción principal. Un color nuevo no entra; un rotulador no cambia de significado. / Black = structure, blue = code and links, green = systems, red = attention and the primary action. No fifth hue; no marker changes meaning.

**The Red Is Rare Rule. / Regla del rojo escaso.** El rojo solo marca puntos de atención: el nombre, el enlace activo, «Escríbeme», el email. Nunca como texto corrido ni decoración. / Red only marks points of attention: the name, the active link, "Escríbeme", the email. Never running text, never decoration.

**The Blue Focus Ring Rule. / Regla del foco azul.** El foco de teclado es un contorno azul de 3px con 3px de separación, no rojo. / Keyboard focus is a 3px blue outline offset 3px, not red.

## Typography

**Display Font:** Kalam 400/700 (con / with Comic Neue, cursive), autoalojada en `public/fonts/` / self-hosted.
**Body Font:** Atkinson Hyperlegible Next, variable 200–800 (con / with system-ui, sans-serif), autoalojada / self-hosted.

**Character:** ES: La mano del profesor escribe los títulos; la sans hiperlegible carga la lectura. EN: The teacher's hand writes the titles; the hyper-legible sans carries the reading.

### Hierarchy
- **Display** (Kalam 700, clamp(3.5rem, 8vw, 6rem), 0.95): solo el nombre del hero, en dos líneas. / The hero name only, on two lines.
- **Headline** (Kalam 700, clamp(2.25rem, 4.5vw, 3.25rem), 1.1): títulos de sección (`SectionTitle`) y el email de contacto (clamp(1.35rem, 5vw, 3.25rem)). / Section titles and the contact email.
- **Title** (Kalam 700, 1.6–2rem, 1.1): subtítulos h3 (Trayectoria, servicios, grupos, notas) y títulos de tarjetas imantadas. / h3 subheads and magnet-card titles.
- **Annotation** (Kalam 400, 1.2rem, 1.3; 22px en el diagrama / in the diagram): notas al margen con flecha. / Margin notes with an arrow.
- **Body** (Atkinson 400, 1.0625rem, 1.6): texto corrido; medida 32–40rem. Entradillas a 1.15–1.2rem. / Running text; measure 32–40rem. Leads at 1.15–1.2rem.
- **Entry title** (Atkinson 700, 1.15rem, 1.3): puesto en la trayectoria; la línea de rol del hero va a 700, clamp(1.35rem, 2.2vw, 1.6rem). / Role in the timeline; the hero role line is 700 at clamp(1.35rem, 2.2vw, 1.6rem).
- **Label** (Atkinson 600, 0.875–0.95rem): navegación, lugar/fecha con cifras tabulares, enlaces de nota. / Navigation, place/date with tabular numerals, note links.

### Named Rules
**The Hand Titles, Sans Reads Rule. / Regla mano titula, sans lee.** Kalam solo para titulares, anotaciones, el email y texto del diagrama. Párrafos, listas, metadatos y navegación siempre en Atkinson. / Kalam only for headings, annotations, the email and diagram text. Paragraphs, lists, metadata and navigation always in Atkinson.

## Layout

ES: Página única: Hero → Perfil → Qué hago → Stack → Proyectos → Contacto. El `body` es el marco (gradiente de aluminio, `frame-w` 14px a cada lado); `main` es la pizarra. Cada sección (`.lesson`) tiene máximo 80rem centrado y padding `s6` arriba, clamp(`s3`, 5vw, `s5`) lateral, `s5` abajo. El hero ocupa `100svh − rail-h`, rejilla 1fr / 1.05fr (texto / diagrama). Espaciado de la escala `s1`–`s6` (0.5 → 6rem).

EN: Single page in the order above. `body` is the frame (aluminium gradient, 14px `frame-w` per side); `main` is the board. Each section is max 80rem, centred, padded `s6` top, clamp(`s3`, 5vw, `s5`) sides, `s5` bottom. The hero fills `100svh − rail-h` in a 1fr / 1.05fr grid (copy / diagram). Spacing uses the `s1`–`s6` scale.

**Responsive:** ≤900px hero y Perfil a una columna, Stack a 2; ≤720px se oculta la marca del raíl y la navegación hace scroll horizontal, servicios y notas a una columna; ≤640px el diagrama cambia a la versión vertical (`diagram-tall`, máx. 22rem); ≤480px tarjetas imantadas al 100 % y Stack a 1 columna. / ≤900px hero and Profile single column, Stack 2-up; ≤720px rail brand hidden and nav scrolls horizontally, services and notes single column; ≤640px the diagram swaps to its tall version; ≤480px magnet cards full width, Stack 1-up.

## Elevation & Depth

ES: Híbrido físico. La pizarra es plana con un hundido interior (borde `frame-lo` de 1px más sombra interior suave). El raíl proyecta una sombra corta hacia abajo; la bandeja tiene sombra interior arriba. Sobre la pizarra, solo los objetos físicos (papel, post-it, imanes, puntos de la trayectoria) tienen sombra, siempre suave y difusa, nunca desplazada y dura.
EN: Physical hybrid. The board is flat with an inset recess. The rail casts a short shadow down; the tray has an inner shadow at its top. On the board only physical objects (paper, notes, magnets, timeline dots) cast shadows, always soft and diffuse, never hard offset.

### Shadow Vocabulary
- **Paper** (`--shadow-paper`): tarjetas imantadas, enlace de salto. / Magnet cards, skip link.
- **Paper lifted**: hover/foco de tarjeta imantada. / Magnet-card hover/focus.
- **Sticky note**: post-its de proyecto. / Project notes.
- **Magnet**: imanes y puntos de la trayectoria. / Magnets and timeline dots.
- **Board recess**, **Rail**, **Tray**: marco de aluminio. / The aluminium frame.

(Valores exactos en `.impeccable/design.json` / exact values in the sidecar.)

### Named Rules
**The Only Objects Cast Shadows Rule. / Regla solo los objetos dan sombra.** Texto, títulos, reglas y trazos de rotulador nunca llevan sombra: están escritos sobre la pizarra, no apoyados en ella. / Text, headings, rules and marker strokes never cast a shadow: they are written on the board, not resting on it.

## Shapes

ES: Papel casi recto (2–3px), imanes perfectamente redondos, trazos de rotulador con extremos y uniones redondeados (`stroke-linecap: round`, grosor base 3, 4 en títulos, 5 en nombre y email). Los objetos de papel van girados entre −1.2° y 1.2° y se enderezan al pasar por encima. Las reglas estructurales son bordes sólidos de 3px. Las cajas del diagrama tienen rx 10 (internas) y 18 (servidor).
EN: Near-square paper (2–3px), perfectly round magnets, marker strokes with round caps and joins (base width 3, 4 under titles, 5 under the name and email). Paper objects sit rotated between −1.2° and 1.2° and straighten on hover. Structural rules are solid 3px borders. Diagram boxes use rx 10 (inner) and 18 (server).

## Components

### Navigation: raíl de aluminio / Aluminium Rail
- **Style:** raíl sticky de 3.5rem con degradado de aluminio, borde inferior `frame-lo`; marca a la izquierda en Kalam 700 1.3rem; enlaces Atkinson 600 0.95rem en `ink`. / Sticky 3.5rem rail with an aluminium gradient; brand left in Kalam; links in Atkinson 600.
- **Hover:** el texto pasa a azul. / Text turns blue.
- **Active:** un subrayado rojo a mano se dibuja bajo la sección visible (IntersectionObserver, `aria-current="location"`). / A red hand-drawn underline draws under the visible section.
- **Mobile:** sin marca, scroll horizontal sin barra. / No brand, horizontal scroll, hidden scrollbar.

### Board and Marker Tray / Pizarra y bandeja
- La pizarra es `main` sobre `board`. El pie es la bandeja de aluminio con tres rotuladores SVG (negro, azul, rojo) y el copyright en `ink-soft` 0.9rem. / The board is `main`; the footer is the aluminium tray with three SVG markers and the copyright.

### Section Title / Título de sección
- h2 en Kalam con un subrayado azul a mano (SVG `pathLength="1"`, grosor 4) que se dibuja al entrar en vista; margen inferior `s4`. / Kalam h2 with a blue hand-drawn underline that draws on entering view.

### Magnet Cards / Tarjetas imantadas (botones)
- **Shape:** papel blanco, radio 3px, sombra papel, girado −1° (la segunda 1.2°), mín. 13rem, padding `s3 s3 s2`. / White paper, 3px radius, paper shadow, rotated.
- **Primary («Escríbeme», mailto):** imán rojo centrado arriba, título Kalam 700 1.6rem en rojo, email debajo en `ink-soft` 0.9rem. / Red magnet, red Kalam title, email below.
- **Secondary (LinkedIn):** imán azul, título en `ink`. / Blue magnet, ink title.
- **Hover / Focus:** se endereza y sube 3px con sombra levantada (0.35s `ease-out`). / Straightens and lifts 3px.

### Timeline / Trayectoria
- Lista con regla izquierda de 3px (azul para trabajo, verde para formación) y puntos-imán planos de 0.9rem del mismo color. Lugar en `ink` 600, fecha en `ink-soft` con cifras tabulares. Una anotación verde con flecha dibujada puede colgar de una entrada. / Left 3px rule (blue work, green education) with flat 0.9rem magnet dots; tabular dates; an optional green arrow annotation.

### Services Table / Tabla de servicios
- Rejilla 2×2 dividida por reglas negras de 3px (vertical entre columnas, horizontal entre filas), sin cajas. Títulos Kalam en azul. A una columna en móvil con reglas horizontales. / 2×2 grid split by 3px black rules, no boxes; blue Kalam headings.

### Stack Groups / Grupos del Stack
- Cuatro columnas; cada h3 Kalam azul con regla inferior de 3px en `currentColor`; elementos Atkinson 600 con un guion de rotulador de 0.75rem. El grupo «Sistemas» va todo en verde. / Four columns; blue Kalam h3 with a 3px underline rule; items with a short marker dash. "Sistemas" is green.

### Sticky-Note Projects / Proyectos en post-it
- Post-it amarillo (`note`) con sombra de banda en la parte superior, radio 2px, girado (−1.2°, 1°, −0.4° en ciclo), padding `s4 s3 s3`; título Kalam 1.6rem; texto #2b2a25. Sin URL no se muestra enlace; sin imagen no hay hueco. Hover: se endereza y sube 2px. / Yellow note, rotated in a cycle; no link without a URL, no placeholder without an image.

### Contact Email / Email de contacto
- Email en Kalam 700 grande en `ink` con subrayado rojo a mano (grosor 5); hover a rojo. Debajo, LinkedIn y ubicación en `ink-soft`. / Large Kalam email with a red hand-drawn underline; turns red on hover.

### Stack Diagram / Diagrama del stack (firma / signature)
- SVG dibujado a rotulador: Cliente → API → Datos en cajas azules dentro de la caja verde del servidor, con anotaciones a mano y flechas. Dos versiones: horizontal (560×440) y vertical (≤640px). Accesible con `title`/`desc`. El texto aparece en fundido 0.5s después de los trazos. / Marker-drawn SVG: client → API → data boxed in blue inside the green server box; wide and tall versions; text fades in after the strokes.

### Motion: draw-on / Trazo que se dibuja
- ES: Todo trazo animable es `.ink-line` con `pathLength="1"` dentro de un contenedor `[data-draw]`. Un script inline añade `js-draw` a `<html>` solo si no hay `prefers-reduced-motion: reduce` ni `navigator.webdriver`; sin esa clase los trazos se ven completos desde el principio. Un IntersectionObserver (umbral 0.35) añade `is-drawn` una vez y deja de observar. `stroke-dashoffset` 1 → 0 en 0.9s `cubic-bezier(0.16, 1, 0.3, 1)`, escalonado 0.15s por trazo hasta el sexto.
- EN: Every drawable stroke is an `.ink-line` with `pathLength="1"` inside a `[data-draw]` container. An inline script adds `js-draw` to `<html>` only when neither reduced motion nor `navigator.webdriver` is present; without it, strokes render complete. An IntersectionObserver (threshold 0.35) adds `is-drawn` once and unobserves. Dash offset 1 → 0 over 0.9s, staggered 0.15s per stroke up to the sixth.

## Do's and Don'ts

### Do:
- **Do** usar solo las cuatro tintas con su significado: negro estructura, azul código/enlaces, verde sistemas, rojo atención y acción principal. / use only the four inks with their meaning.
- **Do** dibujar subrayados, flechas y cajas como SVG `.ink-line` con `pathLength="1"` dentro de `[data-draw]`, para que hereden el trazo y la animación. / draw underlines, arrows and boxes as `.ink-line` SVG with `pathLength="1"` inside `[data-draw]`.
- **Do** mantener Kalam para titulares y anotaciones y Atkinson Hyperlegible Next para todo lo que se lee. / keep Kalam for headings and annotations, Atkinson for everything that is read.
- **Do** dar sombra suave (`--shadow-paper` o similar) y un giro de ±1.2° como máximo solo a objetos físicos: papel, post-its, imanes. / give soft shadow and at most ±1.2° rotation only to physical objects.
- **Do** separar con reglas sólidas de 3px en `ink` o en el color del grupo, no con cajas. / separate with 3px solid rules, not boxes.
- **Do** usar la escala `s1`–`s6` para todo espaciado. / use the `s1`–`s6` scale for all spacing.
- **Do** dejar que el trazo se dibuje una vez y mostrarlo completo con movimiento reducido o automatización. / let strokes draw once, and render them complete under reduced motion or automation.

### Don't:
- **Don't** volver al portfolio oscuro con acentos neón ni al hero partido con foto y dos botones. / return to the dark neon dev portfolio or the split photo-plus-two-buttons hero.
- **Don't** añadir un quinto color de acento ni usar el rojo como texto corrido o decoración. / add a fifth accent hue or use red for running text or decoration.
- **Don't** poner párrafos, listas ni navegación en Kalam. / set paragraphs, lists or navigation in Kalam.
- **Don't** usar sombras duras desplazadas ni sombra sobre texto o trazos. / use hard offset shadows or put shadows on text and strokes.
- **Don't** repetir la animación de dibujo, hacerla en bucle ni animar en scroll continuo. / replay, loop or scroll-scrub the draw animation.
- **Don't** inventar enlaces, imágenes de relleno, métricas ni testimonios en las notas de proyecto. / invent links, placeholder images, metrics or testimonials in project notes.

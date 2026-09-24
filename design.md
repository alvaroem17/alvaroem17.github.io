# design.md

Design system del portfolio — Persona 3 Reload · "mar del alma".
Design system for the portfolio — Persona 3 Reload · "sea of the soul".

> Referencia normativa: **los tokens de `src/styles/global.css` son la única fuente de verdad.**
> Normative reference: **the tokens in `src/styles/global.css` are the single source of truth.**
> Si algo no tiene token, no existe en el sistema. / If it has no token, it doesn't exist in the system.

---

## 1. Concepto / Concept

Estética **Persona 3 Reload**: mar nocturno, luna, profundidad oceánica, esquirlas de cristal y agua.
Angularidad militar-seeS (cuadros, hexágonos, rombos), no formas orgánicas ni curvas suaves.

- Fondo = océano abisal en calma (navy degradado, no negro plano).
- Acento = cyan eléctrico (luz de sonar/pantalla).
- Micro-acento = rojo SEES (alerta, poca cantidad, nunca protagonista).
- Texto = hielo claro; datado como pantalla de terminal (mono).

En una frase: *"un terminal de combate sumergido de noche"*.
One-liner: *"a night-submerged combat terminal".*

---

## 2. Color / Color

### Tokens

| Token | Valor | Uso / Use |
| --- | --- | --- |
| `--color-bg` | `#070b13` | fondo global / page background |
| `--color-deep` | `#05070c` | profundidades, scrollbar / depths, scrollbar |
| `--color-surface` | `#0e1524` | tarjetas, paneles / cards, panels |
| `--color-surface-hi` | `#142039` | elevado / elevated |
| `--color-border` | `#1c2b47` | bordes suaves / soft borders |
| `--color-border-hi` | `#2b4370` | bordes marcados / strong borders |
| `--color-ink` | `#eaf4ff` | texto principal / primary text |
| `--color-ink-dim` | `#7f9cbf` | texto secundario / secondary text |
| `--color-cyan` | `#49d3f2` | acento / accent |
| `--color-ice` | `#b8ecff` | acento claro, shimmer / light accent |
| `--color-sees` | `#e6484b` | micro-acento / micro-accent |
| `--color-glass` | `rgba(130,200,255,.07)` | reflejos de cristal / glass glints |
| `--color-cyan-dim` | `rgba(73,211,242,.12)` | glows cyan / cyan glows |
| `--color-sees-dim` | `rgba(230,72,75,.14)` | glows rojos / red glows |

### Reglas de color / Color rules

- **Nunca** añadir colores fuera de la tabla (ni green, purple, orange, default blues).
- Rojo SEES: máximo ~5% del viewport. Un borde, una etiqueta, un glow pequeño. Nunca un fondo grande.
- Cyan = protagonista. Texto over cyan → siempre `--color-deep`.
- Incrustaciones de profundidad en el fondo: radial `--color-border-hi`, cyan al 8%, degradado deep→bg→deep.

- **Do** use cyan as the accent (glows, active states, borders).
- **Don't** add colors outside the token table.
- **Don't** let SEES-red cover more than ~5% of a viewport.
- Background depth = layered gradients, never flat black.

---

## 3. Tipografía / Typography

| Token | Fuente / Font | Rol / Role |
| --- | --- | --- |
| `--font-display` | **Oswald** | títulos, nav, CTAs / headings, nav, CTAs |
| `--font-logo` | **Michroma** | wordmark, nombre hero / wordmark, hero name |
| `--font-body` | **Rajdhani** | cuerpo / body |
| `--font-mono` | **IBM Plex Mono** | etiquetas, índices, datos / labels, indexes, data |

### Reglas / Rules

- Oswald/Rajdhani/Michroma → `text-transform: uppercase`, `letter-spacing` amplio.
- Mono data (`.mono`): `0.72rem`, `letter-spacing .18em`, mayúsculas.
- Jerarquía por peso/escala, no por color: títulos `--color-ice`, cuerpo `--color-ink-dim`.
- El nombre del hero: Michroma + shimmer de agua al hover, texto con clip (gradiente).
- Tamaños hero nombre: `clamp(2rem, 7.2vw, 4.6rem)`.

- **Do** keep all-caps + tracking on display faces.
- **Don't** set body copy in Michroma or Oswald (too heavy); keep body in Rajdhani.
- **Don't** uppercase long paragraphs.

---

## 4. Espaciado / Spacing

Escala única en rem (multiplicativa):

```
--space-xs 0.5rem    --space-sm 1rem
--space-md 1.5rem    --space-lg 2.5rem    --space-xl 5rem
```

### Reglas / Rules

- Los gaps entre chips/botones de navegación y social → mínimo `--space-sm`.
- CTAs principales entre sí → mínimo `--space-md`.
- Separación entre proyectos: lateral y visible-vertical → `--space-md` (1.5rem).
- Padding interno de tarjetas → `--space-md`.
- Padding de sección → `--space-lg` vertical, `--space-md` horizontal.
- **Nunca** valores sueltos tipo `gap: 12px` o `padding: 7px`; usar la escala.

- **Do** compose layout only from the space tokens.
- **Don't** invent ad-hoc px values (12px, 7px, 9px…) for gaps or paddings.

---

## 5. Formas / Shapes & geometry

Nada de `border-radius`. La angularidad se hace con `clip-path`.

| Utilidad | Clip | Uso |
| --- | --- | --- |
| `.clip` | `--clip-corner` (corte en 2 esquinas) | paneles, tarjetas grandes, botones principales |
| `.clip-notch` | `--clip-notch` (esquina inferior izq) | chips nav/social, inputs |
| `.hex` | hexágono | marcas/decora |
| rombo (`.rotate(45deg)` sobre un cuadrado) | — | bullets, marcadores |

- `--panel-angle: 14px` = tamaño del corte en todas las esquinas.
- `<script>` de esquineras (`.corner-frame`): solo en CTAs destacados o hovers (línea cyan 2px).
- Cuadrados/rombos de 4–18px como bullet/glyph; el punto debe repetir color `currentColor` salvo acento.

### Reglas

- **Do** clip angles via tokens; **Do** reuse `.clip`/`.clip-notch`/`.hex`.
- **Don't** use `border-radius` (rounded looks off-theme) — the only circles allowed are decorative (moon, sonar rings, bubbles).
- Bordes interiores de inputs y tarjetas: 1px con `--color-border` o `--color-border-hi`.

---

## 6. Luz, material y movimiento / Light, material & motion

### Material / Material

- **Vidrio**: `--color-glass` como banda diagonal `linear-gradient(110deg, transparent, var(--color-glass), transparent)` sobre el panel (`.panel-glass`), rotada ±10–12°.
- **Glow**: `box-shadow` con `--color-cyan-dim` / `--color-sees-dim` en hover/active. Nunca glow permanente salvo el nombre del hero y la luna.
- **burbujas**: decoración global fija tras `main`, 8 `<span>`, opacidad 0.04–0.07, keyframes `bubbleRise` de 16–26s.
- **Luna**: solo en Hero, radius, sombra interior.
- **Esquirlas**: Hero únicamente, `clip-path` corner + borde vidrio, animación `floatDrift` 8s escalonada.

### Movimiento / Motion

| Keyframe | Para qué |
| --- | --- |
| `bubbleRise` | burbujas de fondo / background bubbles |
| `sonarPulse` | anillos sonar + `sonar` del Hero |
| `shimmerSweep` | barrido especular del nombre y líneas |
| `floatDrift` | esquirlas y partículas / shards & drift |

- Duraciones 0.2–0.6s para transiciones de estado; 6–26s para ambientes.
- Hover: `translateY(-2…-4px)` + glow + quizá `skewX(-3deg)` en CTAs.
- Entrada de scroll: `.reveal` (IntersectionObserver en `Layout.astro`), transición 0.6s.

- **Do** respect `prefers-reduced-motion` (ya cubierto en `global.css`).
- **Don't** loop animaciones rápidas o parpadeos; el ambiente debe ser calmo.

---

## 7. Patrones de componente / Component patterns

- **Navbar**: nombre arriba-izquierda; chips a la derecha, gap `--space-sm`; scrollspy `.is-active` (borde+glow cyan). El `ul` alineado a `flex-end` para separarlo del nombre. Reloj/ubicación a la derecha (oculto <900px), nombre oculto <640px.
- **Chips (nav y social)**: `.clip-notch`, padding `0.4rem–0.45rem` vertical y `--space-sm` horizontal, mono para el código, rombo `currentColor`, hover `translateY(-2px)` + glow.
- **Sección**: `<SectionTitle>` (celda numérica inclinada + headline + fila de datos) siempre para abrir una sección. Eyebrow formato `Nombre // 0N`.
- **Tarjetas (portfolio)**: `--color-surface`, `--color-border`, `.project-corner` cyan al hover.
- **Grids escalonados (precaución)**: el offset vertical (`translateY`) de impares debe ser **estrictamente menor** que el `row-gap`, o las tarjetas se solapan en el wrap de columnas. Ejemplo actual: offset `--space-xs` (0.5rem) + `row-gap` `calc(--space-md + --space-xs)` (2rem) → aire visible 1.5rem, igual que el `column-gap`.
- **Form**: inputs `.clip-notch`, borde-izquierdo cyan 3px, `:focus` borde cyan + glow (interior usa `--color-deep`); botón submit cyan sólido.
- **Footer**: hexágonos cyan→rojo, líneas degradadas, sociales centradas.

---

## 8. Qué hacer / Do

- Usar **solo** los tokens (color, tipografía, espacio, clip) de `global.css`.
- Comer el código listo: `.clip`, `.clip-notch`, `.hex`, `.mono`, `.corner-frame`, `.reveal`.
- Mantener los datos (redes, proyectos, servicios, skills, sitio) en `src/config/` y en `.env`; nunca hardcodear URLs.
- Añadir una sección nueva = 1 componente en `src/components/sections/` + entrada en la nav (`Layout.astro`).
- Redes sociales: solo se renderizan las definidas en `.env` (el filtro de `config/social.ts`).
- Animar con los keyframes existentes y respetar `prefers-reduced-motion`.
- Verificar con `npx astro check` y `npm run build` tras cada cambio de estilo.

---

## 9. Qué no hacer / Don't

- **No** añadir colores ni fuentes fuera del sistema.
- **No** usar `border-radius` para piezas de UI (solo luna/sonar/burbujas, decorativas).
- **No** inventar medidas de spacing fuera de la escala.
- **No** dejar textos largos en mayúsculas/tracking amplio.
- **No** soldar el rojo SEES como fondo o color dominante.
- **No** escalonar grids con offsets ≥ al `row-gap` (choque entre tarjetas).
- **No** hardcodear URLs ni datos personales en componentes.
- **No** tocar `legacy/` (referencia únicamente).
- **No** añadir librerías de estilo o componentes sin necesidad (convención "premium: simplicity").
- **No** animar elementos importantes con loops rápidos (el ambiente debe ser calmo).

---

## 10. Accesibilidad / Accessibility

- Contrastes: `--color-ink` sobre `--color-bg` (texto principal); `--color-ink-dim` solo para texto secundario.
- `:focus` visible en todos los enlaces/inputs/buttons (borde cyan + glow).
- `prefers-reduced-motion` anula animaciones/transiciones (implementado).
- `aria-hidden` en toda decoración pura (burbujas, sonar, esquirlas, rombos).
- Enlaces externos: `target="_blank"` + `rel="noopener noreferrer"`.
- Navegación por teclado: orden natural del DOM (nav → main → footer).
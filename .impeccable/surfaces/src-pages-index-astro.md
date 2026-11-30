---
version: 1
slug: "src-pages-index-astro"
primary_target: "src/pages/index.astro"
related_targets: ["src/components/sections"]
---

# Surface: portfolio (single page)

Mode: Persuade. Visitor: recruiter / tech lead deciding in under a minute whether to interview Álvaro. Action: contact (mailto email, LinkedIn). Proof: real roles, dates, teaching at Reboot Academy, sysadmin education, projects from src/config. Constraints: no photo or project images yet (pending from the user); no invented claims; Spanish UI.

## Direction contract

THESIS: The site is a whiteboard mid-lesson, written by someone who teaches what he builds. It refuses the dark dev-portfolio with neon accents and the split hero with photo plus two buttons.

OWN-WORLD: White melamine ground with faint erased-marker ghosting, a brushed aluminium frame and tray, four whiteboard markers as the full palette (black for structure, blue for code and links, green for systems and infrastructure, red reserved for focus and the primary action), round magnets, and yellow sticky notes for projects. Marker handwriting carries titles and annotations; a hyper-legible sans carries body copy.

STORY: In the first viewport the visitor learns who he is, that he builds full-stack and has taught it, and that he knows where the code runs. They scan his path and projects as the lesson continues, then write to him.

FIRST VIEWPORT: A full-bleed board inside an aluminium frame. Top left: «Clase de hoy» and the name at very large size in marker, underlined in red. To the right, the stack drawn as a marker diagram (client → API → data, with the Linux/Docker server boxed in green underneath) and annotation arrows. The primary action, «Escríbeme» (mailto), is pinned by a red magnet under the name, with LinkedIn beside it. Navigation sits on the aluminium top rail.

FORM: Classroom whiteboard (grounded pick, my rank 1 of 7; the user chose it over the roll's assigned rank 3). seed:d56c82026f06e688. Signature interaction: marker strokes draw themselves (underlines, arrows, diagram) as each part of the board enters view; motion grammar is writing on the board, calm, once, disabled under reduced motion.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Open decisions
- Contact form had no backend (posted to #). Replaced by direct mailto + LinkedIn until a backend is chosen.
- Photo and project screenshots/links pending from the user.

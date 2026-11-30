export interface Project {
  title: string
  kind: string
  usage: string
  problem: string
  solution: string
  contribution?: string
  stack: string[]
  images?: { src: string; alt: string }[]
  phone?: boolean
}

export const projects: Project[] = [
  {
    title: 'La Lista',
    kind: 'Proyecto personal',
    usage: 'la usan mi familia y amigos',
    problem:
      'Una lista de la compra compartida: quien está en el súper ve al momento lo que falta y lo que otro ya ha cogido.',
    solution:
      'PWA instalable con Vue 3 y Firebase. Cada usuario crea sus listas y las comparte con un código de invitación; los cambios se sincronizan en tiempo real entre móviles y las reglas de Firestore limitan cada lista a sus miembros.',
    stack: ['Vue 3', 'Pinia', 'Firebase Auth', 'Firestore', 'PWA'],
    phone: true,
    images: [
      { src: '/projects/la-lista/lista.webp', alt: 'Lista compartida con los productos agrupados por supermercado' },
      { src: '/projects/la-lista/inicio.webp', alt: 'Pantalla de inicio para crear una lista o unirse con un código' },
      { src: '/projects/la-lista/compartir.webp', alt: 'Diálogo para compartir la lista por código, enlace o WhatsApp' },
    ],
  },
  {
    title: 'Backlog Zero',
    kind: 'Proyecto en equipo',
    usage: 'la usa nuestro grupo de amigos',
    problem:
      'Un diario privado de los videojuegos que juega un grupo de amigos: qué estamos jugando, qué terminamos y qué nota le damos.',
    solution:
      'App web con Laravel, Inertia y React, datos de juegos de IGDB, login con Google y un diario anual de juegos terminados.',
    contribution:
      'Mi parte: perfiles, bibliotecas y diarios visibles entre amigos, la sección Amigos, el bloque Completista de juegos al 100 % y el estado Wishlist.',
    stack: ['Laravel', 'React', 'TypeScript', 'PostgreSQL', 'Docker'],
    images: [
      { src: '/projects/backlog-zero/perfil.webp', alt: 'Perfil de Backlog Zero con estadísticas, notas y el bloque Completista' },
      { src: '/projects/backlog-zero/inicio.webp', alt: 'Inicio de Backlog Zero: a qué juegan los amigos y próximos estrenos' },
      { src: '/projects/backlog-zero/journal.webp', alt: 'Diario anual de juegos terminados con su nota' },
      { src: '/projects/backlog-zero/biblioteca.webp', alt: 'Biblioteca de juegos filtrada por estado' },
    ],
  },
]

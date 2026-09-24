export interface Project {
  title: string
  description: string
  url: string
  image?: string
}

export const projects: Project[] = [
  {
    title: 'Plataforma de formación corporativa',
    description:
      'Aplicación full-stack con Node.js, Vue 3, React y MongoDB para un programa de formación empresarial, con creación de cursos asistida por inteligencia artificial y APIs REST y GraphQL.',
    url: '#',
  },
  {
    title: 'APIs REST y GraphQL',
    description:
      'Diseño, creación y consumo de APIs REST y GraphQL para aplicaciones web full-stack, con modelado avanzado de datos en MongoDB mediante Mongoose.',
    url: '#',
  },
  {
    title: 'Aplicaciones empresariales con WinDev',
    description:
      'Desarrollo y mantenimiento de aplicaciones de negocio durante las prácticas, incluyendo la optimización de consultas de base de datos para mejorar el rendimiento del sistema.',
    url: '#',
  },
  {
    title: 'Migración de código legacy (BASIC)',
    description:
      'Participación en la migración de módulos de un código base heredado en BASIC, incorporando nuevas funcionalidades y mejoras de usabilidad.',
    url: '#',
  },
]
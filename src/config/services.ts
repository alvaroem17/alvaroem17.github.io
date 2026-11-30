export interface Service {
  title: string
  description: string
  systems?: boolean
}

export const services: Service[] = [
  {
    title: 'Desarrollo Full-Stack',
    description:
      'Aplicaciones web completas con Vue 3, React, Node.js y Express, desde la base de datos hasta la interfaz.',
  },
  {
    title: 'Formación & Mentoría',
    description:
      'Instructor de bootcamp full-stack: mentoría a estudiantes y diseño de prompts y material formativo con inteligencia artificial.',
  },
  {
    title: 'Front-end & Interfaces',
    description:
      'Interfaces interactivas y accesibles con Tailwind CSS, componentes reutilizables y una experiencia de usuario cuidada.',
  },
  {
    title: 'APIs & Bases de Datos',
    description:
      'APIs REST y GraphQL con MongoDB (Mongoose) y SQL/MySQL, optimizadas para rendimiento y escalabilidad.',
  },
  {
    title: 'Sistemas & Despliegue',
    description:
      'Base de administración de sistemas en red: Linux, Docker y redes para poner las aplicaciones en producción y mantenerlas.',
    systems: true,
  },
]
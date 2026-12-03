export interface AiPractice {
  title: string
  text: string
}

export const aiIntro =
  'Uso la IA como parte de mi flujo de trabajo diario, no solo como autocompletado: la integro en mis herramientas y la dirijo, reviso y verifico lo que produce.'

export const aiPractices: AiPractice[] = [
  {
    title: 'Claude Code como entorno principal',
    text: 'Le delego tareas de varios pasos (implementar, depurar, revisar código, preparar commits) y valido el resultado.',
  },
  {
    title: 'Un entorno de agentes a medida',
    text: 'Instrucciones de proyecto (CLAUDE.md), skills y plugins propios, subagentes especializados y servidores MCP que lo conectan con el navegador, la documentación y otras herramientas.',
  },
  {
    title: 'Automatización con hooks',
    text: 'Por ejemplo, me llegan notificaciones por Telegram cuando un agente termina o necesita que le responda.',
  },
  {
    title: 'Prompt engineering',
    text: 'Diseño de prompts y de material formativo generado con IA para un bootcamp full-stack.',
  },
  {
    title: 'IA dentro del producto',
    text: 'Plataforma de formación corporativa con creación de cursos asistida por IA.',
  },
]

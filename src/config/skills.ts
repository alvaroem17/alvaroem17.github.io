export interface SkillGroup {
  area: string
  items: string[]
  systems?: boolean
}

export const skillGroups: SkillGroup[] = [
  { area: 'Frontend', items: ['JavaScript', 'HTML / CSS', 'Vue.js', 'React', 'Tailwind CSS'] },
  { area: 'Backend', items: ['Node.js / Express', 'REST / GraphQL', 'PHP / Laravel'] },
  { area: 'Datos', items: ['MongoDB / Mongoose', 'SQL / MySQL'] },
  { area: 'Sistemas', items: ['Linux', 'Docker', 'Git', 'Redes'], systems: true },
]

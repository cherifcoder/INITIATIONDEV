// Helpers de construction des données pédagogiques.
// Chaque module reçoit des identifiants stables pour la progression locale.

export function makeModule({
  id,
  title,
  level,
  duration,
  description,
  icon,
  objectives = [],
  lessons = [],
  exercises = [],
  quiz = [],
  projectId = null,
}) {
  return {
    id,
    title,
    level,
    duration,
    description,
    icon,
    objectives,
    projectId,
    lessons: lessons.map((l, i) => ({
      ...l,
      id: `${id}-l${i + 1}`,
      moduleId: id,
      index: i + 1,
    })),
    exercises: exercises.map((e, i) => ({
      ...e,
      id: `${id}-e${i + 1}`,
      moduleId: id,
      index: i + 1,
    })),
    quiz: {
      id: `${id}-quiz`,
      moduleId: id,
      questions: quiz.map((q, i) => ({ ...q, id: `${id}-q${i + 1}` })),
    },
  }
}

export const lesson = (title, duration, blocks) => ({ title, duration, blocks })
export const p = (text) => ({ type: 'p', text })
export const h = (text) => ({ type: 'h', text })
export const code = (lang, content, title = '') => ({ type: 'code', lang, code: content, title })
export const list = (items) => ({ type: 'list', items })
export const tip = (text) => ({ type: 'tip', text })
export const warn = (text) => ({ type: 'warn', text })
export const demo = (html, css = '', js = '', title = 'Aperçu') => ({
  type: 'demo',
  html,
  css,
  js,
  title,
})

// Un exercice : consigne, code de départ, solution et règles de validation.
// Les règles sont des chaînes compactes : "sel|.carte", "text|Bonjour", etc.
export const ex = (title, difficulty, instructions, starter, solution, checks, extra = {}) => ({
  title,
  difficulty,
  instructions,
  starter,
  solution,
  checks: [...checks, ...(extra.tests || []).map((t) => ({ type: 'js', ...t }))],
  hint: extra.hint || '',
  previewHTML: extra.previewHTML || '',
  previewCSS: extra.previewCSS || '',
  language: extra.language || 'html',
  framework: extra.framework || null,
  solutionNote: extra.solutionNote || '',
})

export const q = (question, options, answer, explain) => ({ question, options, answer, explain })

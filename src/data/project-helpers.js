// Normalise un projet pour l'interface et la vérification.
export const projet = (data) => ({
  hours: '2 h',
  level: 'Débutant',
  difficulty: 1,
  framework: null,
  trackId: null,
  moduleId: null,
  icon: 'FolderCode',
  gradient: 'linear-gradient(135deg,#5eead4,#818cf8)',
  brief: [],
  steps: [],
  tips: [],
  skills: [],
  checks: [],
  ...data,
  starter: { html: '', css: '', js: '', ...(data.starter || {}) },
  solution: { html: '', css: '', js: '', ...(data.solution || {}) },
})

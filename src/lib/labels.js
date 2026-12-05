export const difficultyLabel = ['', 'Très facile', 'Facile', 'Moyen', 'Difficile', 'Expert']

export function languageLabel(language, framework) {
  const base =
    language === 'css' ? 'CSS' : language === 'javascript' || language === 'js' ? 'JavaScript' : 'HTML'
  if (framework === 'bootstrap') return `${base} · Bootstrap 5`
  if (framework === 'tailwind') return `${base} · Tailwind CSS`
  return base
}

export function editorFilename(language) {
  if (language === 'css') return 'styles.css'
  if (language === 'javascript' || language === 'js') return 'script.js'
  return 'index.html'
}

export const PROJECT_FILES = [
  { key: 'html', label: 'index.html', language: 'html' },
  { key: 'css', label: 'styles.css', language: 'css' },
  { key: 'js', label: 'script.js', language: 'javascript' },
]

export function frameworkLabel(framework) {
  if (framework === 'bootstrap') return 'Bootstrap 5'
  if (framework === 'tailwind') return 'Tailwind CSS'
  return 'HTML · CSS · JS'
}

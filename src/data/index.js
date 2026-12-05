import html from './html'
import css from './css'
import javascript from './javascript'
import bootstrap from './bootstrap'
import tailwind from './tailwind'
import rawProjects from './projects'

const rawTracks = [html, css, javascript, bootstrap, tailwind]

export const tracks = rawTracks.map((track) => ({
  ...track,
  modules: track.modules.map((module) => ({ ...module, trackId: track.id })),
}))

export const trackById = Object.fromEntries(tracks.map((track) => [track.id, track]))
export const moduleById = {}
export const lessonById = {}
export const exerciseById = {}
export const quizByModuleId = {}
export const projects = rawProjects.map((project) => ({
  ...project,
  trackTitle: trackById[project.trackId]?.title || 'Projet',
}))
export const projectById = Object.fromEntries(projects.map((project) => [project.id, project]))

tracks.forEach((track) => {
  track.modules.forEach((module) => {
    moduleById[module.id] = module
    quizByModuleId[module.id] = module.quiz
    module.lessons.forEach((item) => {
      lessonById[item.id] = { ...item, trackId: track.id, moduleTitle: module.title }
    })
    module.exercises.forEach((item) => {
      exerciseById[item.id] = { ...item, trackId: track.id, moduleTitle: module.title }
    })
  })
})

export const allModules = tracks.flatMap((track) => track.modules)
export const allLessons = tracks.flatMap((track) => track.modules.flatMap((m) => m.lessons))
export const allExercises = tracks.flatMap((track) => track.modules.flatMap((m) => m.exercises))
export const allQuizzes = tracks.flatMap((track) => track.modules.map((m) => m.quiz))

export const stats = {
  tracks: tracks.length,
  modules: allModules.length,
  lessons: allLessons.length,
  exercises: allExercises.length,
  quizzes: allQuizzes.length,
  quizQuestions: allQuizzes.reduce((sum, quiz) => sum + quiz.questions.length, 0),
  projects: projects.length,
  totalXp:
    allLessons.length * 10 +
    allExercises.length * 25 +
    allQuizzes.length * 60 +
    projects.length * 120,
}

export function trackModules(trackId) {
  return trackById[trackId]?.modules || []
}

export function moduleExercises(moduleId) {
  return moduleById[moduleId]?.exercises || []
}

export function projectsForTrack(trackId) {
  return projects.filter((project) => project.trackId === trackId)
}

export function searchAll(query) {
  const q = query.trim().toLowerCase()
  if (!q) return []
  const results = []
  tracks.forEach((track) => {
    if (track.title.toLowerCase().includes(q)) {
      results.push({ kind: 'Parcours', title: track.title, subtitle: track.subtitle, href: `#/cours/${track.id}` })
    }
    track.modules.forEach((module) => {
      if (module.title.toLowerCase().includes(q) || module.description.toLowerCase().includes(q)) {
        results.push({
          kind: 'Module',
          title: module.title,
          subtitle: `${track.title} · ${module.level}`,
          href: `#/module/${module.id}`,
        })
      }
      module.lessons.forEach((item) => {
        if (item.title.toLowerCase().includes(q)) {
          results.push({
            kind: 'Leçon',
            title: item.title,
            subtitle: `${track.title} · ${module.title}`,
            href: `#/lecon/${item.id}`,
          })
        }
      })
      module.exercises.forEach((item) => {
        if (item.title.toLowerCase().includes(q)) {
          results.push({
            kind: 'Exercice',
            title: item.title,
            subtitle: `${track.title} · ${module.title}`,
            href: `#/exercice/${item.id}`,
          })
        }
      })
    })
  })
  projects.forEach((project) => {
    if (
      project.title.toLowerCase().includes(q) ||
      project.tagline.toLowerCase().includes(q) ||
      project.description.toLowerCase().includes(q)
    ) {
      results.push({
        kind: 'Projet',
        title: project.title,
        subtitle: `${project.trackTitle} · ${project.level}`,
        href: `#/projet/${project.id}`,
      })
    }
  })
  return results.slice(0, 24)
}

export default {
  tracks,
  trackById,
  moduleById,
  lessonById,
  exerciseById,
  quizByModuleId,
  projects,
  projectById,
  stats,
}

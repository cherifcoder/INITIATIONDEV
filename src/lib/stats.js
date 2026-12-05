import { stats } from '../data'

export function moduleProgress(module, progress) {
  const lessons = module.lessons.filter((item) => progress.lessons?.[item.id]?.done).length
  const exercises = module.exercises.filter((item) => progress.exercises?.[item.id]?.done).length
  const quiz = progress.quizzes?.[module.id]?.done ? 1 : 0
  const project = module.projectId && progress.projects?.[module.projectId]?.done ? 1 : 0
  const done = lessons + exercises + quiz + project
  const total = module.lessons.length + module.exercises.length + 1 + (module.projectId ? 1 : 0)
  return { done, total, percent: total ? Math.round((done / total) * 100) : 0, lessons, exercises, quiz, project }
}

export function trackProgress(track, progress, projects = []) {
  const modules = track.modules.map((module) => moduleProgress(module, progress))
  const trackProjects = projects.filter((project) => project.trackId === track.id)
  const projectsDone = trackProjects.filter((project) => progress.projects?.[project.id]?.done).length
  const done = modules.reduce((sum, item) => sum + item.done, 0) + projectsDone
  const total = modules.reduce((sum, item) => sum + item.total, 0) + trackProjects.length
  return {
    done,
    total,
    percent: total ? Math.round((done / total) * 100) : 0,
    modules,
    projectsDone,
    projectsTotal: trackProjects.length,
  }
}

export function overallProgress(progress) {
  const lessons = Object.values(progress.lessons || {}).filter((item) => item.done).length
  const exercises = Object.values(progress.exercises || {}).filter((item) => item.done).length
  const quizzes = Object.values(progress.quizzes || {}).filter((item) => item.done).length
  const projects = Object.values(progress.projects || {}).filter((item) => item.done).length
  const done = lessons + exercises + quizzes + projects
  const total = stats.lessons + stats.exercises + stats.quizzes + stats.projects
  return { done, total, percent: total ? Math.round((done / total) * 100) : 0, lessons, exercises, quizzes, projects }
}

export function resumeTarget(tracks, progress) {
  for (const track of tracks) {
    for (const module of track.modules) {
      for (const item of module.lessons) {
        if (!progress.lessons?.[item.id]?.done) {
          return {
            href: `#/lecon/${item.id}`,
            label: item.title,
            track: track.title,
            module: module.title,
            kind: 'Leçon',
          }
        }
      }
      for (const item of module.exercises) {
        if (!progress.exercises?.[item.id]?.done) {
          return {
            href: `#/exercice/${item.id}`,
            label: item.title,
            track: track.title,
            module: module.title,
            kind: 'Exercice',
          }
        }
      }
    }
  }
  return { href: '#/projets', label: 'Choisir un projet', track: 'Projets', module: 'Portfolio', kind: 'Projet' }
}

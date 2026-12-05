import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import {
  XP,
  addXp,
  computeStreak,
  emptyProgress,
  levelFromXp,
  loadProfile,
  loadProgress,
  saveProfile,
  saveProgress,
} from '../lib/progress'

const ProgressContext = createContext(null)

export function ProgressProvider({ children }) {
  const [progress, setProgress] = useState(loadProgress)
  const [profile, setProfile] = useState(loadProfile)
  const [notice, setNotice] = useState(null)

  useEffect(() => {
    saveProgress(progress)
  }, [progress])

  useEffect(() => {
    saveProfile(profile)
    document.documentElement.dataset.theme = profile.theme || 'light'
  }, [profile])

  const notify = useCallback((message, xp = 0) => {
    setNotice({ id: Date.now(), message, xp })
  }, [])

  const markLesson = useCallback(
    (id) => {
      if (progress.lessons?.[id]?.done) return false
      setProgress((prev) => {
        if (prev.lessons?.[id]?.done) return prev
        return addXp(
          {
            ...prev,
            lessons: { ...prev.lessons, [id]: { done: true, at: new Date().toISOString() } },
          },
          XP.lesson,
        )
      })
      notify('Leçon terminée !', XP.lesson)
      return true
    },
    [progress.lessons, notify],
  )

  const markExercise = useCallback(
    (id, result = {}) => {
      const alreadyDone = Boolean(progress.exercises?.[id]?.done)
      setProgress((prev) => {
        const existing = prev.exercises?.[id] || {}
        const entry = {
          ...existing,
          ...result,
          attempts: (existing.attempts || 0) + 1,
          at: new Date().toISOString(),
          done: true,
        }
        const next = { ...prev, exercises: { ...prev.exercises, [id]: entry } }
        return existing.done ? next : addXp(next, XP.exercise)
      })
      if (!alreadyDone) notify('Exercice validé !', XP.exercise)
      return !alreadyDone
    },
    [progress.exercises, notify],
  )

  const markProject = useCallback(
    (id, result = {}) => {
      const alreadyDone = Boolean(progress.projects?.[id]?.done)
      setProgress((prev) => {
        const existing = prev.projects?.[id] || {}
        const entry = {
          ...existing,
          ...result,
          attempts: (existing.attempts || 0) + 1,
          at: new Date().toISOString(),
          done: true,
        }
        const next = { ...prev, projects: { ...prev.projects, [id]: entry } }
        return existing.done ? next : addXp(next, XP.project)
      })
      if (!alreadyDone) notify('Projet terminé !', XP.project)
      return !alreadyDone
    },
    [progress.projects, notify],
  )

  const markQuiz = useCallback(
    (moduleId, score, total) => {
      const alreadyDone = Boolean(progress.quizzes?.[moduleId]?.done)
      const percent = total ? Math.round((score / total) * 100) : 0
      setProgress((prev) => {
        const existing = prev.quizzes?.[moduleId] || {}
        const entry = {
          ...existing,
          best: Math.max(existing.best || 0, percent),
          score: Math.max(existing.score || 0, score),
          total,
          attempts: (existing.attempts || 0) + 1,
          at: new Date().toISOString(),
          done: true,
        }
        const next = { ...prev, quizzes: { ...prev.quizzes, [moduleId]: entry } }
        return existing.done ? next : addXp(next, XP.quiz)
      })
      if (!alreadyDone) notify('Quiz terminé !', XP.quiz)
      return !alreadyDone
    },
    [progress.quizzes, notify],
  )

  const updateProfile = useCallback((patch) => {
    setProfile((prev) => ({ ...prev, ...patch }))
  }, [])

  const toggleTheme = useCallback(() => {
    setProfile((prev) => ({ ...prev, theme: prev.theme === 'light' ? 'dark' : 'light' }))
  }, [])

  const resetProgress = useCallback(() => {
    setProgress(emptyProgress())
    notify('Progression réinitialisée', 0)
  }, [notify])

  const level = useMemo(() => levelFromXp(progress.xp || 0), [progress.xp])
  const streak = useMemo(() => computeStreak(progress.activity || {}), [progress.activity])

  const counts = useMemo(
    () => ({
      lessons: Object.values(progress.lessons || {}).filter((v) => v.done).length,
      exercises: Object.values(progress.exercises || {}).filter((v) => v.done).length,
      quizzes: Object.values(progress.quizzes || {}).filter((v) => v.done).length,
      projects: Object.values(progress.projects || {}).filter((v) => v.done).length,
    }),
    [progress],
  )

  const value = {
    progress,
    profile,
    level,
    streak,
    counts,
    notice,
    clearNotice: () => setNotice(null),
    markLesson,
    markExercise,
    markProject,
    markQuiz,
    updateProfile,
    toggleTheme,
    resetProgress,
  }

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>
}

export function useProgress() {
  const context = useContext(ProgressContext)
  if (!context) throw new Error('useProgress doit être utilisé dans ProgressProvider')
  return context
}

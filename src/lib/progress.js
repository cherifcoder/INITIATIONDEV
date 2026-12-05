const STORAGE_KEY = 'initiadev.progress.v1'
const PROFILE_KEY = 'initiadev.profile.v1'

export const XP = {
  lesson: 10,
  exercise: 25,
  quiz: 60,
  project: 120,
}

export function emptyProgress() {
  return {
    xp: 0,
    lessons: {},
    exercises: {},
    quizzes: {},
    projects: {},
    activity: {},
    startedAt: new Date().toISOString(),
  }
}

export function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return emptyProgress()
    const parsed = JSON.parse(raw)
    return { ...emptyProgress(), ...parsed }
  } catch {
    return emptyProgress()
  }
}

export function saveProgress(progress) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress))
  } catch {
    /* stockage indisponible */
  }
}

export function loadProfile() {
  try {
    return { name: '', theme: 'dark', ...(JSON.parse(localStorage.getItem(PROFILE_KEY) || '{}') || {}) }
  } catch {
    return { name: '', theme: 'dark' }
  }
}

export function saveProfile(profile) {
  try {
    localStorage.setItem(PROFILE_KEY, JSON.stringify(profile))
  } catch {
    /* stockage indisponible */
  }
}

export function todayKey() {
  return new Date().toISOString().slice(0, 10)
}

export function addXp(progress, amount, kind) {
  const day = todayKey()
  return {
    ...progress,
    xp: (progress.xp || 0) + amount,
    activity: { ...progress.activity, [day]: (progress.activity?.[day] || 0) + amount },
  }
}

export function computeStreak(activity = {}) {
  const days = new Set(Object.keys(activity))
  if (!days.size) return 0
  let streak = 0
  const cursor = new Date()
  // Si rien aujourd'hui, on regarde à partir d'hier pour ne pas casser la série.
  if (!days.has(cursor.toISOString().slice(0, 10))) cursor.setDate(cursor.getDate() - 1)
  while (days.has(cursor.toISOString().slice(0, 10))) {
    streak += 1
    cursor.setDate(cursor.getDate() - 1)
  }
  return streak
}

export function levelFromXp(xp) {
  const levels = [
    { name: 'Curieux', min: 0 },
    { name: 'Apprenti', min: 150 },
    { name: 'Bricoleur', min: 400 },
    { name: 'Développeur', min: 800 },
    { name: 'Artisan', min: 1400 },
    { name: 'Expert', min: 2200 },
    { name: 'Maître du code', min: 3200 },
  ]
  let current = levels[0]
  let next = levels[1]
  for (let i = 0; i < levels.length; i += 1) {
    if (xp >= levels[i].min) {
      current = levels[i]
      next = levels[i + 1] || null
    }
  }
  const floor = current.min
  const ceiling = next ? next.min : current.min + 1000
  return {
    ...current,
    level: levels.indexOf(current) + 1,
    next,
    progress: Math.min(100, Math.round(((xp - floor) / (ceiling - floor)) * 100)),
  }
}

export function dayLabel(dateString) {
  return new Date(dateString).toLocaleDateString('fr-FR', { weekday: 'short', day: 'numeric', month: 'short' })
}

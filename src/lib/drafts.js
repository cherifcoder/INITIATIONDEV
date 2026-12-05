// Brouillons locaux : le code des exercices, projets et playground survit au rechargement.
const PREFIX = 'initiadev.draft.v1'

function key(kind, id) {
  return `${PREFIX}.${kind}.${id}`
}

export function loadDraft(kind, id, fallback) {
  try {
    const raw = localStorage.getItem(key(kind, id))
    if (raw == null) return fallback
    const parsed = JSON.parse(raw)
    return parsed == null ? fallback : parsed
  } catch {
    return fallback
  }
}

export function saveDraft(kind, id, value) {
  try {
    localStorage.setItem(key(kind, id), JSON.stringify(value))
  } catch {
    /* stockage indisponible */
  }
}

export function clearDraft(kind, id) {
  try {
    localStorage.removeItem(key(kind, id))
  } catch {
    /* stockage indisponible */
  }
}

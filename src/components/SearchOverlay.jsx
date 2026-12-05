import { useEffect, useRef, useState } from 'react'
import { Search, X } from 'lucide-react'
import { searchAll, tracks, projects } from '../data'
import { navigate } from '../lib/router'
import Icon from './Icon'

export default function SearchOverlay({ open, onClose }) {
  const [query, setQuery] = useState('')
  const inputRef = useRef(null)

  useEffect(() => {
    if (open) {
      setQuery('')
      const timer = setTimeout(() => inputRef.current?.focus(), 60)
      return () => clearTimeout(timer)
    }
    return undefined
  }, [open])

  useEffect(() => {
    if (!open) return undefined
    const onKey = (event) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  if (!open) return null

  const results = searchAll(query)

  function go(href) {
    navigate(href)
    onClose()
  }

  return (
    <div className="overlay" onMouseDown={onClose} role="dialog" aria-modal="true" aria-label="Recherche">
      <div className="search-panel" onMouseDown={(event) => event.stopPropagation()}>
        <div className="search-field">
          <Search size={18} />
          <input
            ref={inputRef}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Rechercher une leçon, un exercice, un projet…"
            aria-label="Rechercher"
          />
          <button className="icon-btn" onClick={onClose} aria-label="Fermer la recherche"><X size={18} /></button>
        </div>

        {query.trim() ? (
          <div className="search-results">
            {results.length === 0 && <p className="empty">Aucun résultat pour « {query} ».</p>}
            {results.map((result) => (
              <button key={result.href + result.title} className="search-result" onClick={() => go(result.href)}>
                <span className="search-kind">{result.kind}</span>
                <span className="search-text">
                  <strong>{result.title}</strong>
                  <small>{result.subtitle}</small>
                </span>
              </button>
            ))}
          </div>
        ) : (
          <div className="search-suggest">
            <p className="kicker">Parcours</p>
            <div className="suggest-grid">
              {tracks.map((track) => (
                <button key={track.id} className="suggest-card" onClick={() => go(`#/cours/${track.id}`)}>
                  <Icon name={track.icon} size={18} />
                  <span>{track.title}</span>
                </button>
              ))}
            </div>
            <p className="kicker">Projets populaires</p>
            <div className="suggest-list">
              {projects.slice(0, 4).map((project) => (
                <button key={project.id} className="suggest-line" onClick={() => go(`#/projet/${project.id}`)}>
                  <Icon name={project.icon} size={16} />
                  <span>{project.title}</span>
                  <small>{project.level}</small>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

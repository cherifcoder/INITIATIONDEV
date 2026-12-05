import { useMemo, useState } from 'react'
import { ArrowRight, CheckCircle2, Filter, FolderKanban, Search, Sparkles, X } from 'lucide-react'
import { projects, stats, tracks } from '../data'
import { useProgress } from '../context/ProgressContext'
import { difficultyLabel } from '../lib/labels'
import Icon from '../components/Icon'
import ProjectCard from '../components/ProjectCard'
import ProgressBar from '../components/ProgressBar'

export default function Projects() {
  const { progress } = useProgress()
  const [trackFilter, setTrackFilter] = useState('all')
  const [levelFilter, setLevelFilter] = useState('all')
  const [statusFilter, setStatusFilter] = useState('all')
  const [query, setQuery] = useState('')

  const levels = useMemo(() => {
    const map = new Map()
    projects.forEach((project) => {
      const current = map.get(project.level)
      if (current == null || project.difficulty < current) map.set(project.level, project.difficulty)
    })
    return [...map.entries()].sort((a, b) => a[1] - b[1]).map(([level]) => level)
  }, [])

  const doneCount = projects.filter((project) => progress.projects?.[project.id]?.done).length
  const percent = Math.round((doneCount / projects.length) * 100)
  const activeFilters = trackFilter !== 'all' || levelFilter !== 'all' || statusFilter !== 'all' || query.trim()

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return projects
      .filter((project) => (trackFilter === 'all' ? true : project.trackId === trackFilter))
      .filter((project) => (levelFilter === 'all' ? true : project.level === levelFilter))
      .filter((project) => {
        const done = Boolean(progress.projects?.[project.id]?.done)
        if (statusFilter === 'done') return done
        if (statusFilter === 'todo') return !done
        return true
      })
      .filter((project) => {
        if (!q) return true
        return [project.title, project.tagline, project.description, project.level, project.trackTitle, ...(project.skills || [])]
          .join(' ')
          .toLowerCase()
          .includes(q)
      })
      .sort((a, b) => a.difficulty - b.difficulty || a.title.localeCompare(b.title, 'fr'))
  }, [trackFilter, levelFilter, statusFilter, query, progress.projects])

  function resetFilters() {
    setTrackFilter('all')
    setLevelFilter('all')
    setStatusFilter('all')
    setQuery('')
  }

  return (
    <div className="projects-page">
      <header className="page-hero">
        <div>
          <span className="eyebrow"><Sparkles size={14} /> Atelier projets</span>
          <h1>Construis ton portfolio, un projet à la fois.</h1>
          <p>
            {stats.projects} projets guidés, du composant isolé au mini e-commerce. Chaque atelier propose une cible
            visuelle, un code de départ, une vérification automatique et une solution de référence.
          </p>
          <div className="page-hero-meta">
            <span><FolderKanban size={15} /> {stats.projects} projets</span>
            <span><CheckCircle2 size={15} /> {doneCount} terminés</span>
            <span><Filter size={15} /> 5 parcours</span>
          </div>
        </div>
        <div className="overall-card">
          <p className="kicker">Portfolio</p>
          <strong>{percent}%</strong>
          <ProgressBar value={percent} gradient="linear-gradient(90deg,#5eead4,#818cf8)" />
          <span>{doneCount} / {projects.length} projets validés</span>
        </div>
      </header>

      <section className="filters-card">
        <div className="filter-row">
          <div className="filter-search">
            <Search size={16} />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Rechercher un projet, une compétence…"
              aria-label="Rechercher un projet"
            />
            {query && <button className="icon-btn tiny" onClick={() => setQuery('')} aria-label="Effacer la recherche"><X size={14} /></button>}
          </div>
          <div className="filter-status">
            {[
              { id: 'all', label: 'Tous' },
              { id: 'todo', label: 'À faire' },
              { id: 'done', label: 'Terminés' },
            ].map((item) => (
              <button key={item.id} className={`chip ${statusFilter === item.id ? 'active' : ''}`} onClick={() => setStatusFilter(item.id)}>
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="filter-row wrap">
          <div className="filter-group">
            <span className="filter-label">Parcours</span>
            <button className={`chip ${trackFilter === 'all' ? 'active' : ''}`} onClick={() => setTrackFilter('all')}>Tous</button>
            {tracks.map((track) => (
              <button
                key={track.id}
                className={`chip ${trackFilter === track.id ? 'active' : ''}`}
                onClick={() => setTrackFilter(track.id)}
              >
                <Icon name={track.icon} size={13} /> {track.title}
              </button>
            ))}
          </div>
          <div className="filter-group">
            <span className="filter-label">Niveau</span>
            <button className={`chip ${levelFilter === 'all' ? 'active' : ''}`} onClick={() => setLevelFilter('all')}>Tous</button>
            {levels.map((level) => (
              <button key={level} className={`chip ${levelFilter === level ? 'active' : ''}`} onClick={() => setLevelFilter(level)}>
                {level}
              </button>
            ))}
          </div>
        </div>

        <div className="filter-foot">
          <span>{filtered.length} projet{filtered.length > 1 ? 's' : ''} affiché{filtered.length > 1 ? 's' : ''}</span>
          <span className="mini-note">Du plus accessible au plus difficile</span>
          {activeFilters && <button className="btn btn-ghost sm" onClick={resetFilters}><X size={14} /> Réinitialiser</button>}
        </div>
      </section>

      {filtered.length ? (
        <div className="project-grid">
          {filtered.map((project) => <ProjectCard key={project.id} project={project} />)}
        </div>
      ) : (
        <div className="empty-page">
          <h2>Aucun projet ne correspond</h2>
          <p>Essaie un autre parcours, un autre niveau ou efface la recherche.</p>
          <button className="btn btn-primary" onClick={resetFilters}>Réinitialiser les filtres</button>
        </div>
      )}

      <section className="section">
        <div className="certif-banner">
          <div className="certif-icon"><Sparkles size={28} /></div>
          <div>
            <p className="kicker">Méthode</p>
            <h2>Reproduis la cible, puis vérifie ton code.</h2>
            <p>
              Chaque atelier s’ouvre sur un éditeur multi-fichiers, un aperçu live et un onglet « Cible ». La validation
              contrôle le DOM, le CSS calculé et le JavaScript. Difficulté : {difficultyLabel[1]} à {difficultyLabel[5]}.
            </p>
          </div>
          <a className="btn btn-primary" href="#/progression">Ma progression <ArrowRight size={16} /></a>
        </div>
      </section>
    </div>
  )
}

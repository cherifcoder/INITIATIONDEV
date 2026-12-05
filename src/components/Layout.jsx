import { useEffect, useState } from 'react'
import {
  Award,
  BarChart3,
  ChevronRight,
  Code2,
  Flame,
  FolderKanban,
  GraduationCap,
  Home,
  Library,
  Menu,
  Moon,
  Search,
  Sparkles,
  Sun,
  Terminal,
  X,
} from 'lucide-react'
import { moduleById, projects, stats, tracks } from '../data'
import { useProgress } from '../context/ProgressContext'
import { parseRoute } from '../lib/router'
import { overallProgress, trackProgress } from '../lib/stats'
import Icon from './Icon'
import ProgressBar from './ProgressBar'
import SearchOverlay from './SearchOverlay'

const navItems = [
  { href: '#/', label: 'Accueil', icon: Home, match: (p) => p === '/' },
  { href: '#/cours', label: 'Cours', icon: Library, match: (p) => p.startsWith('/cours') || p.startsWith('/module') || p.startsWith('/lecon') || p.startsWith('/exercice') },
  { href: '#/projets', label: 'Projets', icon: FolderKanban, match: (p) => p.startsWith('/projet') },
  { href: '#/playground', label: 'Playground', icon: Terminal, match: (p) => p.startsWith('/playground') },
  { href: '#/progression', label: 'Progression', icon: BarChart3, match: (p) => p.startsWith('/progression') },
  { href: '#/certificat', label: 'Certificat', icon: Award, match: (p) => p.startsWith('/certificat') },
]

function topbarTitle(path) {
  const { pathname, segments } = parseRoute(path)
  if (pathname === '/') return 'Vue d’ensemble'
  if (segments[0] === 'cours') return segments[1] ? 'Parcours' : 'Tous les cours'
  if (segments[0] === 'module') return moduleById[segments[1]]?.title || 'Module'
  if (segments[0] === 'lecon') return 'Leçon'
  if (segments[0] === 'exercice') return 'Exercice'
  if (segments[0] === 'quiz') return 'Quiz'
  if (segments[0] === 'projets') return 'Projets'
  if (segments[0] === 'projet') return 'Atelier projet'
  if (segments[0] === 'playground') return 'Playground'
  if (segments[0] === 'progression') return 'Ma progression'
  if (segments[0] === 'certificat') return 'Certificat'
  return 'InitiaDev'
}

export default function Layout({ children, path }) {
  const { progress, profile, level, streak, counts, notice, clearNotice, toggleTheme } = useProgress()
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const route = parseRoute(path)
  const overall = overallProgress(progress)

  useEffect(() => {
    setMenuOpen(false)
  }, [path])

  useEffect(() => {
    if (!notice) return undefined
    const timer = setTimeout(() => clearNotice(), 3200)
    return () => clearTimeout(timer)
  }, [notice, clearNotice])

  useEffect(() => {
    const onKey = (event) => {
      const typing = ['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName) || document.activeElement?.isContentEditable
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setSearchOpen((open) => !open)
      } else if (event.key === '/' && !typing) {
        event.preventDefault()
        setSearchOpen(true)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <div className="app-shell">
      <aside className={`sidebar ${menuOpen ? 'open' : ''}`}>
        <div className="brand">
          <span className="brand-mark"><Code2 size={20} /></span>
          <span className="brand-text">Initia<em>Dev</em></span>
          <button className="icon-btn sidebar-close" onClick={() => setMenuOpen(false)} aria-label="Fermer le menu"><X size={18} /></button>
        </div>

        <nav className="side-nav" aria-label="Navigation principale">
          {navItems.map((item) => {
            const ItemIcon = item.icon
            const active = item.match(route.pathname)
            return (
              <a key={item.href} href={item.href} className={`side-link ${active ? 'active' : ''}`}>
                <ItemIcon size={18} />
                <span>{item.label}</span>
                {active && <span className="active-dot" />}
              </a>
            )
          })}
        </nav>

        <div className="side-section">
          <p className="side-section-title">Parcours <span>{tracks.length}</span></p>
          <div className="side-tracks">
            {tracks.map((track) => {
              const percent = trackProgress(track, progress, projects).percent
              return (
                <a key={track.id} href={`#/cours/${track.id}`} className="side-track">
                  <span className="side-track-icon" style={{ background: track.gradient }}>
                    <Icon name={track.icon} size={14} />
                  </span>
                  <span className="side-track-text">
                    <span className="side-track-label">{track.title}</span>
                    <ProgressBar value={percent} gradient={track.gradient} size="xs" />
                  </span>
                  <span className="side-track-pct">{percent}%</span>
                </a>
              )
            })}
          </div>
        </div>

        <div className="side-foot">
          <div className="side-level">
            <div className="side-level-head">
              <span><GraduationCap size={15} /> Niveau {level.level}</span>
              <strong>{level.name}</strong>
            </div>
            <ProgressBar value={level.progress} gradient="linear-gradient(90deg,#e07a5f,#81b29a)" size="sm" />
            <div className="side-level-meta">
              <span>{progress.xp || 0} XP</span>
              <span>{level.next ? `${level.next.min} XP` : 'Max'}</span>
            </div>
          </div>
          <p className="side-motto">Apprends en construisant.</p>
        </div>
      </aside>

      {menuOpen && <button className="scrim" onClick={() => setMenuOpen(false)} aria-label="Fermer le menu" />}

      <div className="app-body">
        <header className="topbar">
          <div className="topbar-left">
            <button className="icon-btn menu-btn" onClick={() => setMenuOpen(true)} aria-label="Ouvrir le menu"><Menu size={20} /></button>
            <div className="topbar-title">
              <span className="crumb">InitiaDev <ChevronRight size={12} /> {counts.exercises + counts.lessons} étapes validées</span>
              <strong>{topbarTitle(path)}</strong>
            </div>
          </div>

          <div className="topbar-actions">
            <button className="search-trigger" onClick={() => setSearchOpen(true)}>
              <Search size={16} />
              <span>Rechercher…</span>
              <kbd>Ctrl K</kbd>
            </button>
            <span className="streak-chip" title="Série de jours d’activité"><Flame size={16} /> {streak || 0}</span>
            <button className="icon-btn" onClick={toggleTheme} title="Changer de thème" aria-label="Changer de thème">
              {profile.theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
            </button>
            <a href="#/progression" className="avatar" title={profile.name || 'Mon profil'}>
              {(profile.name || 'A').slice(0, 1).toUpperCase()}
            </a>
          </div>
        </header>

        <main className="page">{children}</main>

        <footer className="page-foot">
          <span>InitiaDev · {stats.tracks} parcours · {stats.modules} modules · {stats.exercises} exercices · {stats.projects} projets</span>
          <span>{overall.percent}% de la plateforme complétée</span>
        </footer>
      </div>

      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />

      {notice && (
        <div className="toast" role="status">
          <Sparkles size={18} />
          <span>{notice.message}</span>
          {notice.xp > 0 && <strong>+{notice.xp} XP</strong>}
        </div>
      )}
    </div>
  )
}

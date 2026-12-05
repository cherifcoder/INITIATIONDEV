import { useMemo } from 'react'
import {
  ArrowRight,
  Award,
  BarChart3,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  Clock,
  Flame,
  FolderKanban,
  GraduationCap,
  ListChecks,
  Lock,
  Medal,
  RotateCcw,
  Sparkles,
  Trophy,
  UserRound,
  Zap,
} from 'lucide-react'
import {
  exerciseById,
  lessonById,
  moduleById,
  projectById,
  projects,
  stats,
  tracks,
} from '../data'
import { useProgress } from '../context/ProgressContext'
import { dayLabel } from '../lib/progress'
import { overallProgress, trackProgress } from '../lib/stats'
import Icon from '../components/Icon'
import ProgressBar from '../components/ProgressBar'

function intensity(xp) {
  if (!xp) return 0
  if (xp < 30) return 1
  if (xp < 80) return 2
  if (xp < 150) return 3
  return 4
}

function buildHeatmap(activity, weeks = 14) {
  const today = new Date()
  today.setHours(12, 0, 0, 0)
  const weekday = (today.getDay() + 6) % 7
  const monday = new Date(today)
  monday.setDate(today.getDate() - weekday)
  const start = new Date(monday)
  start.setDate(monday.getDate() - (weeks - 1) * 7)
  return Array.from({ length: weeks * 7 }, (_, index) => {
    const date = new Date(start)
    date.setDate(start.getDate() + index)
    const key = date.toISOString().slice(0, 10)
    return {
      key,
      date,
      xp: activity?.[key] || 0,
      future: date > today,
      label: dayLabel(key),
    }
  })
}

function buildRecent(progress) {
  const items = []
  Object.entries(progress.lessons || {}).forEach(([id, entry]) => {
    if (entry?.done) items.push({ id, kind: 'Leçon', title: lessonById[id]?.title || id, href: `#/lecon/${id}`, at: entry.at, xp: 10, icon: BookOpen })
  })
  Object.entries(progress.exercises || {}).forEach(([id, entry]) => {
    if (entry?.done) items.push({ id, kind: 'Exercice', title: exerciseById[id]?.title || id, href: `#/exercice/${id}`, at: entry.at, xp: 25, icon: ListChecks })
  })
  Object.entries(progress.quizzes || {}).forEach(([id, entry]) => {
    if (entry?.done) items.push({ id, kind: 'Quiz', title: moduleById[id]?.title || id, href: `#/quiz/${id}`, at: entry.at, xp: 60, icon: Trophy })
  })
  Object.entries(progress.projects || {}).forEach(([id, entry]) => {
    if (entry?.done) items.push({ id, kind: 'Projet', title: projectById[id]?.title || id, href: `#/projet/${id}`, at: entry.at, xp: 120, icon: FolderKanban })
  })
  return items
    .filter((item) => item.at)
    .sort((a, b) => new Date(b.at) - new Date(a.at))
    .slice(0, 9)
}

export default function Progress() {
  const { progress, profile, level, streak, counts, updateProfile, resetProgress } = useProgress()
  const overall = overallProgress(progress)
  const heatmap = useMemo(() => buildHeatmap(progress.activity), [progress.activity])
  const recent = useMemo(() => buildRecent(progress), [progress])
  const activeDays = heatmap.filter((day) => day.xp > 0).length
  const trackStats = tracks.map((track) => ({ track, result: trackProgress(track, progress, projects) }))

  const badges = [
    { id: 'first', label: 'Premier pas', description: 'Terminer une leçon', unlocked: counts.lessons >= 1, icon: Sparkles },
    { id: 'ten', label: 'Dix exercices', description: 'Valider 10 exercices', unlocked: counts.exercises >= 10, icon: ListChecks },
    { id: 'quiz', label: 'Quiz validé', description: 'Terminer un quiz', unlocked: counts.quizzes >= 1, icon: Trophy },
    { id: 'builder', label: 'Bâtisseur', description: 'Terminer un projet', unlocked: counts.projects >= 1, icon: FolderKanban },
    { id: 'streak', label: 'Série de 7 jours', description: '7 jours d’activité', unlocked: streak >= 7, icon: Flame },
    { id: 'expert', label: 'Niveau 4', description: 'Atteindre le niveau Développeur', unlocked: level.level >= 4, icon: GraduationCap },
  ]

  function handleReset() {
    const confirmed = window.confirm('Réinitialiser toute ta progression, ton XP et ton activité ? Cette action est définitive.')
    if (confirmed) resetProgress()
  }

  return (
    <div className="progress-page">
      <header className="page-hero">
        <div>
          <span className="eyebrow"><BarChart3 size={14} /> Tableau de bord</span>
          <h1>Ta progression, jour après jour.</h1>
          <p>
            Chaque leçon, exercice, quiz et projet validé fait avancer ton niveau. Garde le rythme, même quelques minutes
            par jour suffisent pour entretenir la série.
          </p>
          <div className="page-hero-meta">
            <span><Zap size={15} /> {progress.xp || 0} XP</span>
            <span><Flame size={15} /> Série de {streak} jour{streak > 1 ? 's' : ''}</span>
            <span><CheckCircle2 size={15} /> {overall.done} étapes validées</span>
          </div>
        </div>
        <div className="overall-card">
          <p className="kicker">Plateforme complétée</p>
          <strong>{overall.percent}%</strong>
          <ProgressBar value={overall.percent} gradient="linear-gradient(90deg,#5eead4,#818cf8)" />
          <span>{overall.done} / {overall.total} étapes</span>
        </div>
      </header>

      <section className="stat-grid">
        <article className="stat-card">
          <span className="stat-icon xp"><Zap size={20} /></span>
          <div><p className="kicker">Expérience</p><strong>{progress.xp || 0} XP</strong><span className="stat-sub">sur {stats.totalXp} XP possibles</span></div>
        </article>
        <article className="stat-card">
          <span className="stat-icon level"><GraduationCap size={20} /></span>
          <div><p className="kicker">Niveau {level.level}</p><strong>{level.name}</strong><span className="stat-sub">{level.next ? `Prochain : ${level.next.name} à ${level.next.min} XP` : 'Niveau maximum atteint'}</span></div>
        </article>
        <article className="stat-card">
          <span className="stat-icon streak"><Flame size={20} /></span>
          <div><p className="kicker">Série en cours</p><strong>{streak} jour{streak > 1 ? 's' : ''}</strong><span className="stat-sub">{activeDays} jour{activeDays > 1 ? 's' : ''} actif{activeDays > 1 ? 's' : ''} récemment</span></div>
        </article>
        <article className="stat-card">
          <span className="stat-icon steps"><Medal size={20} /></span>
          <div><p className="kicker">Étapes validées</p><strong>{overall.done}</strong><span className="stat-sub">{counts.exercises} exercices · {counts.projects} projets</span></div>
        </article>
      </section>

      <div className="progress-layout">
        <div className="progress-main">
          <section className="panel activity-panel">
            <div className="panel-head">
              <div>
                <p className="kicker">Activité</p>
                <h2>14 dernières semaines</h2>
              </div>
              <span className="soft-chip"><CalendarDays size={14} /> {activeDays} jours actifs</span>
            </div>
            <div className="heatmap-wrap">
              <div className="heatmap-legend">
                <span>Moins</span>
                {[0, 1, 2, 3, 4].map((levelValue) => <i key={levelValue} className={`heat-cell lvl-${levelValue}`} />)}
                <span>Plus</span>
              </div>
              <div className="heatmap" role="img" aria-label="Carte d’activité des quatorze dernières semaines">
                {heatmap.map((day) => (
                  <span
                    key={day.key}
                    className={`heat-cell lvl-${intensity(day.xp)} ${day.future ? 'future' : ''}`}
                    title={`${day.label} · ${day.xp} XP`}
                  />
                ))}
              </div>
            </div>
            <p className="mini-note">Une case = un jour. L’intensité reflète l’XP gagné ce jour-là.</p>
          </section>

          <section className="panel">
            <div className="panel-head">
              <div>
                <p className="kicker">Parcours</p>
                <h2>Progression par compétence</h2>
              </div>
              <span className="soft-chip"><BarChart3 size={14} /> {tracks.length} parcours</span>
            </div>
            <div className="track-progress-list">
              {trackStats.map(({ track, result }) => (
                <article className="track-progress-row" key={track.id} style={{ '--accent': track.color }}>
                  <span className="track-progress-icon" style={{ background: track.gradient }}><Icon name={track.icon} size={18} /></span>
                  <div className="track-progress-body">
                    <div className="track-progress-head">
                      <a href={`#/cours/${track.id}`}><strong>{track.title}</strong></a>
                      <span>{result.done} / {result.total} étapes</span>
                    </div>
                    <ProgressBar value={result.percent} gradient={track.gradient} size="sm" />
                    <div className="track-progress-foot">
                      <span>{result.modules.filter((module) => module.percent === 100).length} / {track.modules.length} modules terminés</span>
                      <strong>{result.percent}%</strong>
                    </div>
                  </div>
                  <a className="icon-btn" href={`#/cours/${track.id}`} aria-label={`Ouvrir ${track.title}`}><ArrowRight size={16} /></a>
                </article>
              ))}
            </div>
          </section>

          <section className="panel">
            <div className="panel-head">
              <div>
                <p className="kicker">Journal</p>
                <h2>Activité récente</h2>
              </div>
              {recent.length > 0 && <span className="mini-note">Tes dernières validations</span>}
            </div>
            {recent.length ? (
              <div className="recent-list">
                {recent.map((item) => {
                  const RecentIcon = item.icon
                  return (
                    <a className="recent-row" key={`${item.kind}-${item.id}`} href={item.href}>
                      <span className="recent-icon"><RecentIcon size={16} /></span>
                      <span className="recent-body">
                        <strong>{item.title}</strong>
                        <small>{item.kind} · {new Date(item.at).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}</small>
                      </span>
                      <span className="recent-xp">+{item.xp} XP</span>
                    </a>
                  )
                })}
              </div>
            ) : (
              <div className="panel-empty">
                <Clock size={24} />
                <p>Rien pour l’instant. Termine une leçon pour lancer ton journal d’activité.</p>
                <a className="btn btn-primary sm" href="#/cours">Commencer <ArrowRight size={15} /></a>
              </div>
            )}
          </section>
        </div>

        <aside className="progress-side">
          <section className="panel profile-panel">
            <div className="profile-head">
              <span className="profile-avatar">{(profile.name || 'A').slice(0, 1).toUpperCase()}</span>
              <div>
                <p className="kicker">Profil local</p>
                <h2>{profile.name || 'Apprenant·e'}</h2>
              </div>
            </div>
            <label className="field">
              <span><UserRound size={14} /> Ton prénom (pour le certificat)</span>
              <input
                value={profile.name}
                onChange={(event) => updateProfile({ name: event.target.value })}
                placeholder="Ex. Camille"
                maxLength={40}
              />
            </label>
            <div className="profile-level">
              <div className="profile-level-head">
                <span>Niveau {level.level} · {level.name}</span>
                <strong>{progress.xp || 0} XP</strong>
              </div>
              <ProgressBar value={level.progress} gradient="linear-gradient(90deg,#5eead4,#818cf8)" size="sm" />
              <span className="mini-note">{level.next ? `${level.next.min - (progress.xp || 0)} XP avant ${level.next.name}` : 'Sommet atteint'}</span>
            </div>
            <a className="btn btn-primary block" href="#/certificat"><Award size={16} /> Mon certificat</a>
          </section>

          <section className="panel badges-panel">
            <div className="panel-head">
              <div>
                <p className="kicker">Récompenses</p>
                <h2>Badges</h2>
              </div>
              <span className="soft-chip">{badges.filter((badge) => badge.unlocked).length} / {badges.length}</span>
            </div>
            <div className="badge-grid">
              {badges.map((badge) => {
                const BadgeIcon = badge.icon
                return (
                  <div className={`badge-card ${badge.unlocked ? 'unlocked' : 'locked'}`} key={badge.id} title={badge.description}>
                    <span>{badge.unlocked ? <BadgeIcon size={18} /> : <Lock size={16} />}</span>
                    <strong>{badge.label}</strong>
                    <small>{badge.description}</small>
                  </div>
                )
              })}
            </div>
          </section>

          <section className="panel reset-panel">
            <p className="kicker">Zone sensible</p>
            <h3>Repartir de zéro</h3>
            <p>Efface l’XP, les validations et tout l’historique stocké dans ce navigateur.</p>
            <button className="btn btn-danger block" onClick={handleReset}><RotateCcw size={16} /> Réinitialiser ma progression</button>
          </section>
        </aside>
      </div>
    </div>
  )
}

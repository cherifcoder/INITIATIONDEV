import { ArrowLeft, ArrowRight, Award, BookOpen, CheckCircle2, Clock, FolderKanban, ListChecks, Play, Target } from 'lucide-react'
import { projects, trackById } from '../data'
import { useProgress } from '../context/ProgressContext'
import { moduleProgress, trackProgress } from '../lib/stats'
import Icon from '../components/Icon'
import ProgressBar from '../components/ProgressBar'
import ProjectCard from '../components/ProjectCard'

function trackResume(track, progress) {
  for (const module of track.modules) {
    for (const item of module.lessons) {
      if (!progress.lessons?.[item.id]?.done) return { href: `#/lecon/${item.id}`, label: `Reprendre : ${item.title}` }
    }
    for (const item of module.exercises) {
      if (!progress.exercises?.[item.id]?.done) return { href: `#/exercice/${item.id}`, label: `S’exercer : ${item.title}` }
    }
  }
  return { href: `#/module/${track.modules[0].id}`, label: 'Revoir le parcours' }
}

export default function Track({ trackId }) {
  const { progress } = useProgress()
  const track = trackById[trackId]

  if (!track) {
    return (
      <div className="empty-page">
        <h1>Parcours introuvable</h1>
        <p>Ce parcours n’existe pas ou a été déplacé.</p>
        <a className="btn btn-primary" href="#/cours">Retour aux cours</a>
      </div>
    )
  }

  const result = trackProgress(track, progress, projects)
  const resume = trackResume(track, progress)
  const trackProjects = projects.filter((project) => project.trackId === track.id)
  const exerciseCount = track.modules.reduce((sum, module) => sum + module.exercises.length, 0)

  return (
    <div className="track-page">
      <a className="back-link" href="#/cours"><ArrowLeft size={16} /> Tous les cours</a>

      <header className="track-hero" style={{ '--accent': track.color }}>
        <div className="track-hero-main">
          <span className="track-hero-icon" style={{ background: track.gradient }}><Icon name={track.icon} size={34} /></span>
          <div>
            <span className="eyebrow">{track.subtitle} · {track.level}</span>
            <h1>{track.title}</h1>
            <p>{track.description}</p>
            <div className="track-hero-meta">
              <span><FolderKanban size={15} /> {track.modules.length} modules</span>
              <span><BookOpen size={15} /> {track.modules.length * 3} leçons</span>
              <span><ListChecks size={15} /> {exerciseCount} exercices</span>
              <span><Clock size={15} /> {track.hours}</span>
            </div>
          </div>
        </div>
        <div className="track-hero-side">
          <div className="track-score">
            <p className="kicker">Progression</p>
            <strong>{result.percent}%</strong>
            <ProgressBar value={result.percent} gradient={track.gradient} />
            <span>{result.done} / {result.total} étapes</span>
          </div>
          <a className="btn btn-primary block" href={resume.href}><Play size={17} /> {resume.label}</a>
        </div>
      </header>

      <section className="section">
        <div className="section-head">
          <div>
            <p className="kicker">Les modules</p>
            <h2>Progresser étape par étape</h2>
          </div>
          <span className="soft-chip"><Target size={14} /> {result.modules.filter((m) => m.percent === 100).length} / {track.modules.length} terminés</span>
        </div>

        <div className="module-list">
          {track.modules.map((module, index) => {
            const mp = moduleProgress(module, progress)
            return (
              <article className="module-card" key={module.id}>
                <div className="module-index">{String(index + 1).padStart(2, '0')}</div>
                <div className="module-icon"><Icon name={module.icon} size={22} /></div>
                <div className="module-body">
                  <div className="module-head">
                    <div>
                      <span className="level-pill">{module.level}</span>
                      <h3>{module.title}</h3>
                    </div>
                    <span className="module-duration"><Clock size={13} /> {module.duration}</span>
                  </div>
                  <p>{module.description}</p>
                  <ul className="module-objectives">
                    {module.objectives.slice(0, 3).map((objective) => <li key={objective}><CheckCircle2 size={14} /> {objective}</li>)}
                  </ul>
                  <div className="module-meta">
                    <span><BookOpen size={14} /> {module.lessons.length} leçons</span>
                    <span><ListChecks size={14} /> {module.exercises.length} exercices</span>
                    <span><Award size={14} /> Quiz</span>
                    <span><FolderKanban size={14} /> Projet</span>
                  </div>
                </div>
                <div className="module-side">
                  <div className="module-percent">
                    <strong>{mp.percent}%</strong>
                    <span>{mp.done}/{mp.total}</span>
                  </div>
                  <ProgressBar value={mp.percent} gradient={track.gradient} size="sm" />
                  <a className="btn btn-ghost sm" href={`#/module/${module.id}`}>Ouvrir <ArrowRight size={15} /></a>
                </div>
              </article>
            )
          })}
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <div>
            <p className="kicker">Application</p>
            <h2>Les projets {track.title}</h2>
            <p>Chaque module se conclut par un projet. Retrouve-les tous dans l’atelier.</p>
          </div>
          <a className="link-arrow" href="#/projets">Tous les projets <ArrowRight size={16} /></a>
        </div>
        <div className="project-grid">
          {trackProjects.map((project) => <ProjectCard key={project.id} project={project} />)}
        </div>
      </section>
    </div>
  )
}

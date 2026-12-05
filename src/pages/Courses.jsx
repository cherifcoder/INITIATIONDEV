import { ArrowRight, BookOpen, CheckCircle2, Clock, Layers, Sparkles } from 'lucide-react'
import { projects, stats, tracks } from '../data'
import { useProgress } from '../context/ProgressContext'
import { overallProgress } from '../lib/stats'
import Icon from '../components/Icon'
import ProgressBar from '../components/ProgressBar'
import TrackCard from '../components/TrackCard'

export default function Courses() {
  const { progress } = useProgress()
  const overall = overallProgress(progress)

  return (
    <div className="courses-page">
      <header className="page-hero">
        <div>
          <span className="eyebrow"><Sparkles size={14} /> Programme complet</span>
          <h1>Du débutant à l’expert, un chemin balisé.</h1>
          <p>
            Cinq parcours, {stats.modules} modules et {stats.exercises} exercices. Chaque module contient trois leçons,
            au moins vingt exercices progressifs, un quiz et un projet d’application.
          </p>
          <div className="page-hero-meta">
            <span><Layers size={15} /> {stats.modules} modules</span>
            <span><BookOpen size={15} /> {stats.lessons} leçons</span>
            <span><CheckCircle2 size={15} /> {overall.done} étapes validées</span>
          </div>
        </div>
        <div className="overall-card">
          <p className="kicker">Progression globale</p>
          <strong>{overall.percent}%</strong>
          <ProgressBar value={overall.percent} gradient="linear-gradient(90deg,#e07a5f,#81b29a)" />
          <span>{overall.done} / {overall.total} étapes</span>
        </div>
      </header>

      <section className="section tight">
        <div className="track-grid">
          {tracks.map((track) => <TrackCard key={track.id} track={track} />)}
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <div>
            <p className="kicker">Le programme</p>
            <h2>Tous les modules, parcours par parcours</h2>
          </div>
        </div>
        <div className="program">
          {tracks.map((track) => (
            <div key={track.id} className="program-block">
              <a className="program-track" href={`#/cours/${track.id}`}>
                <span className="program-track-icon" style={{ background: track.gradient }}><Icon name={track.icon} size={18} /></span>
                <span>
                  <strong>{track.title}</strong>
                  <small>{track.modules.length} modules · {track.hours}</small>
                </span>
                <ArrowRight size={16} />
              </a>
              <div className="program-modules">
                {track.modules.map((module) => (
                  <a key={module.id} className="program-module" href={`#/module/${module.id}`}>
                    <span className="program-module-icon"><Icon name={module.icon} size={17} /></span>
                    <span className="program-module-text">
                      <strong>{module.title}</strong>
                      <small>{module.level} · <Clock size={12} /> {module.duration} · {module.exercises.length} exercices</small>
                    </span>
                    <span className="program-module-arrow"><ArrowRight size={15} /></span>
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="mini-projects">
          <div>
            <p className="kicker">Après les cours</p>
            <h2>{projects.length} projets pour ancrer les acquis</h2>
            <p>Du composant isolé au mini e-commerce, chaque projet possède une cible visuelle et une vérification automatique.</p>
          </div>
          <a className="btn btn-primary" href="#/projets">Voir les projets <ArrowRight size={16} /></a>
        </div>
      </section>
    </div>
  )
}

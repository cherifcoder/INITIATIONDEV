import { ArrowLeft, ArrowRight, Award, BookOpen, CheckCircle2, ChevronRight, Circle, Clock, FolderKanban, ListChecks, Play, Target, Trophy } from 'lucide-react'
import { moduleById, projectById, trackById } from '../data'
import { useProgress } from '../context/ProgressContext'
import { moduleProgress } from '../lib/stats'
import Icon from '../components/Icon'
import ProgressBar from '../components/ProgressBar'
import ProjectCard from '../components/ProjectCard'

export const difficultyLabel = ['', 'Très facile', 'Facile', 'Moyen', 'Difficile', 'Expert']

export default function Module({ moduleId }) {
  const { progress } = useProgress()
  const module = moduleById[moduleId]

  if (!module) {
    return (
      <div className="empty-page">
        <h1>Module introuvable</h1>
        <p>Ce module n’existe pas ou a été déplacé.</p>
        <a className="btn btn-primary" href="#/cours">Retour aux cours</a>
      </div>
    )
  }

  const track = trackById[module.trackId]
  const result = moduleProgress(module, progress)
  const project = module.projectId ? projectById[module.projectId] : null
  const quiz = progress.quizzes?.[module.id]
  const firstUndone = module.lessons.find((item) => !progress.lessons?.[item.id]?.done) || module.lessons[0]
  const moduleIndex = track.modules.findIndex((item) => item.id === module.id)
  const nextModule = track.modules[moduleIndex + 1]

  return (
    <div className="module-page">
      <a className="back-link" href={`#/cours/${track.id}`}><ArrowLeft size={16} /> {track.title}</a>

      <header className="module-hero">
        <div className="module-hero-main">
          <span className="module-hero-icon" style={{ background: track.gradient }}><Icon name={module.icon} size={30} /></span>
          <div>
            <div className="module-hero-tags">
              <span className="level-pill">{module.level}</span>
              <span className="soft-chip"><Clock size={13} /> {module.duration}</span>
              <span className="soft-chip"><ListChecks size={13} /> {module.exercises.length} exercices</span>
            </div>
            <h1>{module.title}</h1>
            <p>{module.description}</p>
          </div>
        </div>
        <div className="module-hero-side">
          <div className="module-score">
            <p className="kicker">Module</p>
            <strong>{result.percent}%</strong>
            <ProgressBar value={result.percent} gradient={track.gradient} />
            <span>{result.done} / {result.total} étapes</span>
          </div>
          <a className="btn btn-primary block" href={`#/lecon/${firstUndone.id}`}><Play size={17} /> {result.lessons ? 'Continuer les leçons' : 'Commencer le module'}</a>
        </div>
      </header>

      <section className="objectives-card">
        <div className="objectives-head">
          <Target size={18} />
          <h2>Objectifs pédagogiques</h2>
        </div>
        <div className="objectives-grid">
          {module.objectives.map((objective) => (
            <span key={objective}><CheckCircle2 size={15} /> {objective}</span>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <div>
            <p className="kicker">Cours</p>
            <h2>Les leçons</h2>
          </div>
          <span className="soft-chip"><BookOpen size={14} /> {module.lessons.length} leçons · {module.duration}</span>
        </div>
        <div className="lesson-list">
          {module.lessons.map((item, index) => {
            const done = progress.lessons?.[item.id]?.done
            return (
              <a className={`lesson-row ${done ? 'done' : ''}`} key={item.id} href={`#/lecon/${item.id}`}>
                <span className="lesson-num">{String(index + 1).padStart(2, '0')}</span>
                <span className="lesson-state">{done ? <CheckCircle2 size={20} /> : <Circle size={20} />}</span>
                <span className="lesson-row-body">
                  <strong>{item.title}</strong>
                  <small>{item.duration} · {item.blocks.length} blocs de contenu</small>
                </span>
                <span className="lesson-row-action">{done ? 'Relire' : 'Lire'} <ChevronRight size={16} /></span>
              </a>
            )
          })}
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <div>
            <p className="kicker">Entraînement</p>
            <h2>{module.exercises.length} exercices progressifs</h2>
            <p>Du plus simple au plus difficile. Chaque exercice est vérifié automatiquement dans ton navigateur.</p>
          </div>
          <span className="soft-chip"><ListChecks size={14} /> {result.exercises} / {module.exercises.length} validés</span>
        </div>
        <div className="exercise-table">
          {module.exercises.map((item, index) => {
            const done = progress.exercises?.[item.id]?.done
            return (
              <a className={`exercise-row ${done ? 'done' : ''}`} key={item.id} href={`#/exercice/${item.id}`}>
                <span className="exercise-num">{String(index + 1).padStart(2, '0')}</span>
                <span className="exercise-state">{done ? <CheckCircle2 size={18} /> : <Circle size={18} />}</span>
                <span className="exercise-row-title">
                  <strong>{item.title}</strong>
                  <small>{item.language === 'css' ? 'CSS' : item.language === 'javascript' ? 'JavaScript' : 'HTML'} · {difficultyLabel[item.difficulty] || 'Exercice'}</small>
                </span>
                <span className="difficulty small" title={`Difficulté ${item.difficulty}/5`}>
                  {[1, 2, 3, 4, 5].map((step) => <i key={step} className={step <= item.difficulty ? 'on' : ''} />)}
                </span>
                <span className="exercise-row-action">{done ? 'Revoir' : 'Faire'} <ArrowRight size={15} /></span>
              </a>
            )
          })}
        </div>
      </section>

      <section className="module-bottom">
        <a className="quiz-card" href={`#/quiz/${module.id}`}>
          <span className="quiz-icon"><Trophy size={24} /></span>
          <span>
            <span className="kicker">Quiz du module</span>
            <h3>{module.quiz.questions.length} questions pour valider</h3>
            <p>{quiz?.done ? `Meilleur score : ${quiz.best}%` : 'Teste ta compréhension en quelques minutes.'}</p>
          </span>
          <span className="btn btn-ghost sm">{quiz?.done ? 'Refaire' : 'Commencer'} <ArrowRight size={15} /></span>
        </a>

        {project && (
          <div className="module-project">
            <p className="kicker">Projet du module</p>
            <ProjectCard project={project} />
          </div>
        )}
      </section>

      <div className="module-next">
        {nextModule ? (
          <a className="btn btn-primary" href={`#/module/${nextModule.id}`}>Module suivant : {nextModule.title} <ArrowRight size={16} /></a>
        ) : (
          <a className="btn btn-primary" href={`#/cours/${track.id}`}><Award size={16} /> Revoir le parcours</a>
        )}
        <a className="btn btn-ghost" href={`#/cours/${track.id}`}><FolderKanban size={16} /> Tous les modules</a>
      </div>
    </div>
  )
}

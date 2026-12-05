import { ArrowRight, BadgeCheck, BookOpen, CheckCircle2, Code2, FolderKanban, GraduationCap, Play, Sparkles, Trophy, Zap } from 'lucide-react'
import { projects, stats, tracks } from '../data'
import { useProgress } from '../context/ProgressContext'
import { overallProgress, resumeTarget } from '../lib/stats'
import Icon from '../components/Icon'
import ProgressBar from '../components/ProgressBar'
import ProjectCard from '../components/ProjectCard'
import TrackCard from '../components/TrackCard'

const method = [
  { icon: BookOpen, title: 'Apprends', text: 'Des leçons courtes, illustrées d’exemples que tu peux modifier immédiatement.' },
  { icon: Zap, title: 'Pratique', text: '313 exercices classés du plus simple au plus difficile, corrigés dans le navigateur.' },
  { icon: Trophy, title: 'Construis', text: '30 projets guidés pour transformer les bases en portfolio concret.' },
]

export default function Home() {
  const { progress, profile, level, streak } = useProgress()
  const overall = overallProgress(progress)
  const resume = resumeTarget(tracks, progress)
  const featured = [projects.find((p) => p.id === 'projet-calculatrice'), projects.find((p) => p.id === 'projet-carte-produit'), projects.find((p) => p.id === 'projet-dashboard-bootstrap')].filter(Boolean)
  const started = progress.xp > 0

  return (
    <div className="home">
      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow"><Sparkles size={14} /> Plateforme 2026 · 100 % gratuite</span>
          <h1>
            Deviens développeur,
            <span className="grad-text"> du premier div au projet final.</span>
          </h1>
          <p className="hero-lead">
            HTML, CSS, JavaScript, Bootstrap et Tailwind : cinq parcours progressifs, des exercices corrigés automatiquement
            et trente projets pour construire ton portfolio.
          </p>
          <div className="hero-actions">
            <a className="btn btn-primary lg" href="#/cours"><Play size={18} /> Commencer maintenant</a>
            <a className="btn btn-ghost lg" href="#/projets"><FolderKanban size={18} /> Explorer les projets</a>
          </div>
          <div className="hero-stats">
            <div><strong>{stats.tracks}</strong><span>parcours</span></div>
            <div><strong>{stats.modules}</strong><span>modules</span></div>
            <div><strong>{stats.exercises}</strong><span>exercices</span></div>
            <div><strong>{stats.projects}</strong><span>projets</span></div>
          </div>
        </div>

        <div className="hero-panel">
          <div className="hero-window">
            <div className="preview-bar">
              <span className="preview-dots"><i /><i /><i /></span>
              <span className="preview-title">progression.js</span>
            </div>
            <pre>{`const parcours = {
  niveau: "débutant",
  objectif: "expert",
  projets: ${stats.projects},
  exercices: ${stats.exercises}
};

// Prochaine étape
verser XP → compétence`}</pre>
          </div>

          <div className="continue-card">
            <div className="continue-head">
              <span className="kicker">{started ? 'Reprendre où tu en étais' : 'Ton point de départ'}</span>
              <span className="xp-chip"><Zap size={13} /> {progress.xp || 0} XP</span>
            </div>
            <h3>{resume.label}</h3>
            <p>{resume.track} · {resume.module}</p>
            <div className="continue-progress">
              <ProgressBar value={overall.percent} gradient="linear-gradient(90deg,#e07a5f,#81b29a)" size="sm" />
              <span>{overall.percent}%</span>
            </div>
            <a className="btn btn-primary block" href={resume.href}>{started ? 'Continuer' : 'Démarrer'} <ArrowRight size={17} /></a>
            <div className="continue-meta">
              <span><GraduationCap size={14} /> Niveau {level.level} · {level.name}</span>
              <span><Zap size={14} /> Série {streak || 0} j</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <div>
            <p className="kicker">Les parcours</p>
            <h2>Choisis ta prochaine compétence</h2>
            <p>Chaque parcours combine leçons, exercices progressifs, quiz et un projet final.</p>
          </div>
          <a className="link-arrow" href="#/cours">Tous les cours <ArrowRight size={16} /></a>
        </div>
        <div className="track-grid">
          {tracks.map((track) => <TrackCard key={track.id} track={track} />)}
        </div>
      </section>

      <section className="section">
        <div className="method-grid">
          {method.map((item, index) => (
            <article className="method-card" key={item.title}>
              <span className="method-index">0{index + 1}</span>
              <span className="method-icon"><item.icon size={22} /></span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <div>
            <p className="kicker">Ateliers projets</p>
            <h2>Des réalisations, pas juste des exercices</h2>
            <p>Reproduis une cible visuelle, code dans l’éditeur et vérifie ton résultat en un clic.</p>
          </div>
          <a className="link-arrow" href="#/projets">Les 30 projets <ArrowRight size={16} /></a>
        </div>
        <div className="project-grid">
          {featured.map((project) => <ProjectCard key={project.id} project={project} />)}
        </div>
      </section>

      <section className="certif-banner">
        <div className="certif-icon"><Trophy size={30} /></div>
        <div>
          <p className="kicker">Objectif final</p>
          <h2>{profile.name ? `${profile.name}, ton certificat t’attend.` : 'Un certificat à la fin du chemin.'}</h2>
          <p>Valide les leçons, les exercices, les quiz et les projets pour débloquer ton certificat InitiaDev.</p>
          <div className="certif-badges">
            <span><CheckCircle2 size={14} /> {overall.lessons}/{stats.lessons} leçons</span>
            <span><CheckCircle2 size={14} /> {overall.exercises}/{stats.exercises} exercices</span>
            <span><BadgeCheck size={14} /> {overall.projects}/{stats.projects} projets</span>
          </div>
        </div>
        <a className="btn btn-primary" href="#/certificat">Voir mon certificat <ArrowRight size={16} /></a>
      </section>

      <section className="section code-cta">
        <div>
          <p className="kicker">Playground</p>
          <h2>Une idée ? Teste-la tout de suite.</h2>
          <p>HTML, CSS, JavaScript, Bootstrap ou Tailwind : ouvre un bac à sable avec aperçu live et console.</p>
        </div>
        <div className="code-cta-actions">
          <a className="btn btn-primary" href="#/playground"><Code2 size={17} /> Ouvrir le playground</a>
          <span className="mini-note">Aucun compte requis · sauvegarde locale</span>
        </div>
      </section>
    </div>
  )
}

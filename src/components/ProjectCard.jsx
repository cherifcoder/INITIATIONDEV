import { useProgress } from '../context/ProgressContext'
import Icon from './Icon'

export default function ProjectCard({ project }) {
  const { progress } = useProgress()
  const done = progress.projects?.[project.id]?.done
  return (
    <a className="project-card" href={`#/projet/${project.id}`}>
      <div className="project-card-head">
        <span className="project-icon" style={{ background: project.gradient }}><Icon name={project.icon} size={22} /></span>
        <span className={`level-pill ${done ? 'done' : ''}`}>{done ? 'Terminé' : project.level}</span>
      </div>
      <h3>{project.title}</h3>
      <p>{project.tagline}</p>
      <div className="project-meta">
        <span>{project.trackTitle}</span>
        <span>{project.hours}</span>
      </div>
      <div className="difficulty" title={`Difficulté ${project.difficulty}/5`}>
        {[1, 2, 3, 4, 5].map((step) => (
          <i key={step} className={step <= project.difficulty ? 'on' : ''} />
        ))}
        <span>Difficulté {project.difficulty}/5</span>
      </div>
    </a>
  )
}

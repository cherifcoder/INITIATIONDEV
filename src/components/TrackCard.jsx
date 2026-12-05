import { projects } from '../data'
import { useProgress } from '../context/ProgressContext'
import { trackProgress } from '../lib/stats'
import Icon from './Icon'
import ProgressBar from './ProgressBar'

export default function TrackCard({ track }) {
  const { progress } = useProgress()
  const result = trackProgress(track, progress, projects)
  const exercises = track.modules.reduce((sum, module) => sum + module.exercises.length, 0)
  return (
    <a className="track-card" href={`#/cours/${track.id}`} style={{ '--accent': track.color }}>
      <div className="track-card-head">
        <span className="track-icon" style={{ background: track.gradient }}><Icon name={track.icon} size={24} /></span>
        <span className="level-pill">{track.level}</span>
      </div>
      <h3>{track.title}</h3>
      <p className="track-sub">{track.subtitle}</p>
      <p className="track-desc">{track.description}</p>
      <div className="track-metrics">
        <span><strong>{track.modules.length}</strong> modules</span>
        <span><strong>{exercises}</strong> exercices</span>
        <span><strong>{result.projectsTotal}</strong> projets</span>
      </div>
      <div className="track-progress">
        <div className="track-progress-label"><span>Progression</span><strong>{result.percent}%</strong></div>
        <ProgressBar value={result.percent} gradient={track.gradient} size="sm" />
      </div>
    </a>
  )
}

import { useCallback, useEffect, useMemo, useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Clock,
  Code2,
  Copy,
  Eye,
  EyeOff,
  FileCode2,
  FolderKanban,
  Lightbulb,
  ListChecks,
  Monitor,
  RotateCcw,
  Sparkles,
  Target,
  Wrench,
} from 'lucide-react'
import { moduleById, projectById, projects, trackById } from '../data'
import { useProgress } from '../context/ProgressContext'
import { clearDraft, loadDraft, saveDraft } from '../lib/drafts'
import { difficultyLabel, frameworkLabel, PROJECT_FILES } from '../lib/labels'
import { buildProjectCheckDocument, buildProjectDocument } from '../lib/preview'
import CodeEditor from '../components/CodeEditor'
import Icon from '../components/Icon'
import PreviewFrame from '../components/PreviewFrame'
import VerifyPanel from '../components/VerifyPanel'

function draftId(id) {
  return `project-${id}`
}

export default function Project({ projectId }) {
  const { progress, markProject } = useProgress()
  const project = projectById[projectId]
  const module = project ? moduleById[project.moduleId] : null
  const track = project ? trackById[project.trackId] : null

  const [files, setFiles] = useState(() => {
    if (!project) return { html: '', css: '', js: '' }
    const draft = loadDraft('project', draftId(project.id), null)
    return draft && typeof draft === 'object' ? { ...project.starter, ...draft } : { ...project.starter }
  })
  const [previewFiles, setPreviewFiles] = useState(files)
  const [activeFile, setActiveFile] = useState('html')
  const [view, setView] = useState('preview')
  const [showSolution, setShowSolution] = useState(false)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!project) return
    const draft = loadDraft('project', draftId(project.id), null)
    const next = draft && typeof draft === 'object' ? { ...project.starter, ...draft } : { ...project.starter }
    setFiles(next)
    setPreviewFiles(next)
    setActiveFile('html')
    setView('preview')
    setShowSolution(false)
  }, [project])

  useEffect(() => {
    if (!project) return
    saveDraft('project', draftId(project.id), files)
  }, [files, project])

  useEffect(() => {
    const timer = setTimeout(() => setPreviewFiles(files), 520)
    return () => clearTimeout(timer)
  }, [files])

  const previewDoc = useMemo(() => {
    if (!project) return ''
    return buildProjectDocument({
      html: previewFiles.html,
      css: previewFiles.css,
      js: previewFiles.js,
      framework: project.framework,
      title: project.title,
      showConsole: true,
    })
  }, [previewFiles, project])

  const targetDoc = useMemo(() => {
    if (!project) return ''
    return buildProjectDocument({
      html: project.solution.html,
      css: project.solution.css,
      js: project.solution.js,
      framework: project.framework,
      title: `Cible — ${project.title}`,
      showConsole: false,
    })
  }, [project])

  const handleComplete = useCallback(
    (results) => {
      if (!project) return
      const allOk = results.length > 0 && results.every((item) => item.ok)
      if (allOk) markProject(project.id, { score: results.length, total: results.length })
    },
    [project, markProject],
  )

  if (!project || !track) {
    return (
      <div className="empty-page">
        <h1>Projet introuvable</h1>
        <p>Ce projet n’existe pas ou a été déplacé.</p>
        <a className="btn btn-primary" href="#/projets">Retour aux projets</a>
      </div>
    )
  }

  const fileMeta = PROJECT_FILES.find((file) => file.key === activeFile) || PROJECT_FILES[0]
  const done = progress.projects?.[project.id]?.done
  const trackProjects = projects.filter((item) => item.trackId === project.trackId)
  const projectIndex = trackProjects.findIndex((item) => item.id === project.id)
  const previous = trackProjects[projectIndex - 1]
  const next = trackProjects[projectIndex + 1]

  async function copyActive() {
    try {
      await navigator.clipboard.writeText(files[activeFile] || '')
      setCopied(true)
      setTimeout(() => setCopied(false), 1600)
    } catch {
      /* presse-papiers indisponible */
    }
  }

  function resetProject() {
    setFiles({ ...project.starter })
    setPreviewFiles({ ...project.starter })
    clearDraft('project', draftId(project.id))
  }

  function loadSolution() {
    setFiles({ ...project.solution })
    setPreviewFiles({ ...project.solution })
    setView('preview')
    setActiveFile('html')
  }

  const nonEmptySolution = PROJECT_FILES.filter((file) => project.solution[file.key])

  return (
    <div className="project-page">
      <div className="work-topline">
        <a className="back-link" href={`#/cours/${track.id}`}><ArrowLeft size={16} /> {track.title}</a>
        <span className="work-crumb">{track.title} <ArrowRight size={12} /> Projet {projectIndex + 1} / {trackProjects.length}</span>
      </div>

      <header className="work-hero" style={{ '--accent': track.color }}>
        <div className="work-hero-main">
          <span className="work-icon" style={{ background: project.gradient }}><Icon name={project.icon} size={28} /></span>
          <div className="work-hero-copy">
            <div className="work-tags">
              <span className={`level-pill ${done ? 'done' : ''}`}>{done ? 'Projet terminé' : project.level}</span>
              <span className="soft-chip">{frameworkLabel(project.framework)}</span>
              <span className="soft-chip"><Clock size={13} /> {project.hours}</span>
              <span className="soft-chip"><Target size={13} /> {difficultyLabel[project.difficulty] || 'Progressif'}</span>
            </div>
            <h1>{project.title}</h1>
            <p>{project.tagline}</p>
          </div>
        </div>
        <div className="work-hero-side">
          {module && (
            <a className="work-module-link" href={`#/module/${module.id}`}>
              <span className="kicker">Module lié</span>
              <strong>{module.title}</strong>
              <span>Voir la théorie <ArrowRight size={13} /></span>
            </a>
          )}
        </div>
      </header>

      <div className="project-layout">
        <aside className="project-aside">
          <section className="brief-card">
            <p className="kicker">Le brief</p>
            <p className="brief-text">{project.description}</p>
            <div className="skill-chips">
              {project.skills.map((skill) => <span key={skill} className="skill-chip">{skill}</span>)}
            </div>
          </section>

          <section className="brief-card">
            <div className="brief-card-head"><ListChecks size={16} /><p className="kicker">À réaliser</p></div>
            <ol className="steps-list">
              {project.brief.map((item, index) => (
                <li key={item}><span>{index + 1}</span><p>{item}</p></li>
              ))}
            </ol>
          </section>

          <section className="brief-card">
            <div className="brief-card-head"><Wrench size={16} /><p className="kicker">Méthode conseillée</p></div>
            <ol className="steps-list method">
              {project.steps.map((item, index) => (
                <li key={item}><span>{index + 1}</span><p>{item}</p></li>
              ))}
            </ol>
          </section>

          <section className="brief-card">
            <div className="brief-card-head"><Lightbulb size={16} /><p className="kicker">Astuces</p></div>
            <ul className="tips-list">
              {project.tips.map((tip) => <li key={tip}><Lightbulb size={13} /><span>{tip}</span></li>)}
            </ul>
          </section>

          <section className="brief-card brief-nav">
            {previous ? (
              <a href={`#/projet/${previous.id}`}><ArrowLeft size={15} /><span><small>Projet précédent</small><strong>{previous.title}</strong></span></a>
            ) : (
              <span className="brief-nav-empty"><FolderKanban size={15} /><span><small>Projet précédent</small><strong>Début du parcours</strong></span></span>
            )}
            {next ? (
              <a href={`#/projet/${next.id}`}><span><small>Projet suivant</small><strong>{next.title}</strong></span><ArrowRight size={15} /></a>
            ) : (
              <a href="#/projets"><span><small>Pour continuer</small><strong>Tous les projets</strong></span><FolderKanban size={15} /></a>
            )}
          </section>
        </aside>

        <div className="project-main">
          <div className="workspace-toolbar project-toolbar">
            <div className="file-tabs" role="tablist" aria-label="Fichiers du projet">
              {PROJECT_FILES.map((file) => (
                <button
                  key={file.key}
                  className={`file-tab ${activeFile === file.key ? 'active' : ''}`}
                  onClick={() => setActiveFile(file.key)}
                  role="tab"
                  aria-selected={activeFile === file.key}
                >
                  <FileCode2 size={14} /> {file.label}
                  {files[file.key]?.trim() && <i className="file-dot" aria-hidden="true" />}
                </button>
              ))}
            </div>
            <div className="toolbar-actions">
              <button className="icon-btn" onClick={copyActive} title={`Copier ${fileMeta.label}`}>
                {copied ? <Check size={16} /> : <Copy size={16} />}
              </button>
              <button className="icon-btn" onClick={resetProject} title="Revenir au code de départ"><RotateCcw size={16} /></button>
              <button className={`btn btn-ghost sm ${showSolution ? 'active' : ''}`} onClick={() => setShowSolution((value) => !value)}>
                {showSolution ? <EyeOff size={15} /> : <Eye size={15} />}
                {showSolution ? 'Masquer' : 'Solution'}
              </button>
            </div>
          </div>

          <div className="workspace">
            <div className="workspace-pane editor-pane">
              <CodeEditor
                value={files[activeFile]}
                onChange={(value) => setFiles((previousFiles) => ({ ...previousFiles, [activeFile]: value }))}
                language={fileMeta.language}
                height="100%"
                ariaLabel={`Éditeur ${fileMeta.label}`}
              />
            </div>
            <div className="workspace-pane preview-pane">
              <div className="pane-tabs">
                <button className={view === 'preview' ? 'active' : ''} onClick={() => setView('preview')}><Monitor size={14} /> Aperçu live</button>
                <button className={view === 'target' ? 'active' : ''} onClick={() => setView('target')}><Target size={14} /> Cible</button>
                <span className="pane-hint">Console incluse</span>
              </div>
              <PreviewFrame doc={view === 'preview' ? previewDoc : targetDoc} title={view === 'preview' ? 'Mon projet' : 'Résultat attendu'} height="100%" />
            </div>
          </div>

          {showSolution && (
            <section className="solution-card">
              <div className="solution-head">
                <div>
                  <p className="kicker">Solution de référence</p>
                  <h3>Les {nonEmptySolution.length} fichiers du projet</h3>
                </div>
                <button className="btn btn-primary sm" onClick={loadSolution}><Check size={15} /> Charger la solution</button>
              </div>
              <div className="solution-files">
                {nonEmptySolution.map((file) => (
                  <div className="solution-file" key={file.key}>
                    <span className="solution-file-label">{file.label}</span>
                    <pre><code>{project.solution[file.key]}</code></pre>
                  </div>
                ))}
              </div>
            </section>
          )}

          <VerifyPanel
            checks={project.checks}
            buildDocument={(runId) =>
              buildProjectCheckDocument({
                html: files.html,
                css: files.css,
                js: files.js,
                framework: project.framework,
                checks: project.checks,
                runId,
              })
            }
            onComplete={handleComplete}
            label="Vérifier le projet"
          />

          {done && (
            <div className="completion-banner">
              <CheckCircle2 size={22} />
              <div>
                <strong>Projet validé, +120 XP</strong>
                <span>Beau travail : tu peux maintenant l’ajouter à ton portfolio.</span>
              </div>
              {next ? <a className="btn btn-primary sm" href={`#/projet/${next.id}`}>Projet suivant <ArrowRight size={15} /></a> : <a className="btn btn-primary sm" href="#/certificat">Mon certificat <Sparkles size={15} /></a>}
            </div>
          )}

          <footer className="work-foot">
            {previous ? <a className="btn btn-ghost" href={`#/projet/${previous.id}`}><ArrowLeft size={16} /> {previous.title}</a> : <span />}
            <a className="btn btn-ghost" href="#/projets"><Code2 size={16} /> Tous les projets</a>
            {next ? <a className="btn btn-primary" href={`#/projet/${next.id}`}>{next.title} <ArrowRight size={16} /></a> : <a className="btn btn-primary" href="#/certificat">Voir mon certificat <ArrowRight size={16} /></a>}
          </footer>
        </div>
      </div>
    </div>
  )
}

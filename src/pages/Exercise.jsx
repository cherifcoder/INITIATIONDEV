import { useCallback, useEffect, useMemo, useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Circle,
  ClipboardCheck,
  Copy,
  Eye,
  EyeOff,
  FileCode2,
  Lightbulb,
  ListChecks,
  Play,
  RotateCcw,
  Target,
  Trophy,
} from 'lucide-react'
import { exerciseById, moduleById, trackById } from '../data'
import { useProgress } from '../context/ProgressContext'
import { checkLabel } from '../lib/checker'
import { clearDraft, loadDraft, saveDraft } from '../lib/drafts'
import { difficultyLabel, editorFilename, languageLabel } from '../lib/labels'
import { buildCheckDocument, buildPreviewDocument } from '../lib/preview'
import { moduleProgress } from '../lib/stats'
import CodeEditor from '../components/CodeEditor'
import Icon from '../components/Icon'
import Inline from '../components/Inline'
import PreviewFrame from '../components/PreviewFrame'
import ProgressBar from '../components/ProgressBar'
import VerifyPanel from '../components/VerifyPanel'

function draftKey(id) {
  return `exercise-${id}`
}

export default function Exercise({ exerciseId }) {
  const { progress, markExercise } = useProgress()
  const exercise = exerciseById[exerciseId]
  const module = exercise ? moduleById[exercise.moduleId] : null
  const track = module ? trackById[module.trackId] : null

  const [code, setCode] = useState(() =>
    exercise ? loadDraft('exercise', draftKey(exercise.id), exercise.starter) : '',
  )
  const [previewCode, setPreviewCode] = useState(code)
  const [tab, setTab] = useState('preview')
  const [showHint, setShowHint] = useState(false)
  const [showSolution, setShowSolution] = useState(false)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!exercise) return undefined
    setCode(loadDraft('exercise', draftKey(exercise.id), exercise.starter))
    setShowHint(false)
    setShowSolution(false)
    setTab('preview')
    return undefined
  }, [exercise])

  useEffect(() => {
    if (!exercise) return undefined
    saveDraft('exercise', draftKey(exercise.id), code)
    return undefined
  }, [code, exercise])

  useEffect(() => {
    const timer = setTimeout(() => setPreviewCode(code), 480)
    return () => clearTimeout(timer)
  }, [code])

  const previewDoc = useMemo(() => {
    if (!exercise) return ''
    return buildPreviewDocument({
      code: previewCode,
      language: exercise.language,
      previewHTML: exercise.previewHTML,
      previewCSS: exercise.previewCSS,
      framework: exercise.framework,
      title: exercise.title,
      showConsole: true,
    })
  }, [exercise, previewCode])

  const hasVisualTarget = Boolean(exercise && (exercise.language !== 'javascript' || exercise.previewHTML))

  const targetDoc = useMemo(() => {
    if (!exercise || !hasVisualTarget) return ''
    return buildPreviewDocument({
      code: exercise.solution,
      language: exercise.language,
      previewHTML: exercise.previewHTML,
      previewCSS: exercise.previewCSS,
      framework: exercise.framework,
      title: `Cible — ${exercise.title}`,
      showConsole: false,
    })
  }, [exercise, hasVisualTarget])

  const handleComplete = useCallback(
    (results) => {
      if (!exercise) return
      const allOk = results.length > 0 && results.every((item) => item.ok)
      if (allOk) markExercise(exercise.id, { score: results.length, total: results.length })
    },
    [exercise, markExercise],
  )

  async function copyCode() {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      setTimeout(() => setCopied(false), 1600)
    } catch {
      /* presse-papiers indisponible */
    }
  }

  function resetStarter() {
    setCode(exercise.starter)
    setPreviewCode(exercise.starter)
    clearDraft('exercise', draftKey(exercise.id))
  }

  function loadSolution() {
    setCode(exercise.solution)
    setPreviewCode(exercise.solution)
    setTab('preview')
  }

  if (!exercise || !module || !track) {
    return (
      <div className="empty-page">
        <h1>Exercice introuvable</h1>
        <p>Cet exercice n’existe pas ou a été déplacé.</p>
        <a className="btn btn-primary" href="#/cours">Retour aux cours</a>
      </div>
    )
  }

  const done = progress.exercises?.[exercise.id]?.done
  const index = module.exercises.findIndex((item) => item.id === exercise.id)
  const previous = module.exercises[index - 1]
  const next = module.exercises[index + 1]
  const result = moduleProgress(module, progress)

  return (
    <div className="exercise-page">
      <div className="work-topline">
        <a className="back-link" href={`#/module/${module.id}`}><ArrowLeft size={16} /> {module.title}</a>
        <span className="work-crumb">{track.title} <ArrowRight size={12} /> Exercice {index + 1} / {module.exercises.length}</span>
      </div>

      <header className="work-hero" style={{ '--accent': track.color }}>
        <div className="work-hero-main">
          <span className="work-icon" style={{ background: track.gradient }}><Icon name={module.icon} size={26} /></span>
          <div className="work-hero-copy">
            <div className="work-tags">
              <span className={`level-pill ${done ? 'done' : ''}`}>{done ? 'Exercice validé' : `Exercice ${index + 1}`}</span>
              <span className="soft-chip">{languageLabel(exercise.language, exercise.framework)}</span>
              <span className="soft-chip"><Target size={13} /> {difficultyLabel[exercise.difficulty] || 'Progressif'}</span>
            </div>
            <h1>{exercise.title}</h1>
            <p>{module.title} · {track.title}</p>
          </div>
        </div>
        <div className="work-hero-side">
          <div className="work-mini-progress">
            <div className="work-mini-head">
              <span>Module</span>
              <strong>{result.exercises} / {module.exercises.length}</strong>
            </div>
            <ProgressBar value={result.percent} gradient={track.gradient} size="sm" />
            <span className="mini-note">{result.percent}% du module complété</span>
          </div>
          <a className="btn btn-ghost sm" href={`#/module/${module.id}`}>Voir le module <ArrowRight size={15} /></a>
        </div>
      </header>

      <div className="exercise-layout">
        <aside className="exercise-aside">
          <section className="brief-card">
            <p className="kicker">Consigne</p>
            <p className="brief-text"><Inline text={exercise.instructions} /></p>
            {exercise.hint && (
              <>
                <button className="hint-toggle" onClick={() => setShowHint((value) => !value)}>
                  <Lightbulb size={16} /> {showHint ? 'Masquer l’indice' : 'Afficher un indice'}
                </button>
                {showHint && <p className="hint-box"><Inline text={exercise.hint} /></p>}
              </>
            )}
          </section>

          <section className="brief-card">
            <p className="kicker">Critères automatiques</p>
            <ul className="criteria-list">
              {exercise.checks.map((check, checkIndex) => (
                <li key={checkIndex}><ClipboardCheck size={15} /><span>{checkLabel(check)}</span></li>
              ))}
            </ul>
          </section>

          <section className="brief-card brief-nav">
            {previous ? (
              <a href={`#/exercice/${previous.id}`}><ArrowLeft size={15} /><span><small>Précédent</small><strong>{previous.title}</strong></span></a>
            ) : (
              <span className="brief-nav-empty"><Circle size={15} /><span><small>Précédent</small><strong>Début du module</strong></span></span>
            )}
            {next ? (
              <a href={`#/exercice/${next.id}`}><span><small>Suivant</small><strong>{next.title}</strong></span><ArrowRight size={15} /></a>
            ) : (
              <a href={`#/quiz/${module.id}`}><span><small>Pour finir</small><strong>Quiz du module</strong></span><Trophy size={15} /></a>
            )}
          </section>
        </aside>

        <div className="exercise-main">
          <div className="workspace-toolbar">
            <span className="file-pill"><FileCode2 size={15} /> {editorFilename(exercise.language)}</span>
            <div className="toolbar-actions">
              <button className="icon-btn" onClick={copyCode} title="Copier mon code">
                {copied ? <Check size={16} /> : <Copy size={16} />}
              </button>
              <button className="icon-btn" onClick={resetStarter} title="Revenir au code de départ"><RotateCcw size={16} /></button>
              <button className={`btn btn-ghost sm ${showSolution ? 'active' : ''}`} onClick={() => setShowSolution((value) => !value)}>
                {showSolution ? <EyeOff size={15} /> : <Eye size={15} />}
                {showSolution ? 'Masquer la solution' : 'Voir la solution'}
              </button>
            </div>
          </div>

          <div className="workspace">
            <div className="workspace-pane editor-pane">
              <CodeEditor value={code} onChange={setCode} language={exercise.language} height="100%" ariaLabel="Éditeur de l’exercice" />
            </div>
            <div className="workspace-pane preview-pane">
              <div className="pane-tabs">
                <button className={tab === 'preview' ? 'active' : ''} onClick={() => setTab('preview')}><Play size={14} /> Aperçu live</button>
                <button className={tab === 'target' ? 'active' : ''} onClick={() => setTab('target')}><Target size={14} /> Cible</button>
                <span className="pane-hint">Mise à jour auto</span>
              </div>
              {tab === 'preview' ? (
                <PreviewFrame doc={previewDoc} title="Mon code" height="100%" />
              ) : hasVisualTarget ? (
                <PreviewFrame doc={targetDoc} title="Résultat attendu" height="100%" />
              ) : (
                <div className="target-panel">
                  <span className="target-panel-icon"><Target size={24} /></span>
                  <h3>Objectif vérifié en JavaScript</h3>
                  <p>Cet exercice n’a pas de rendu visuel : la validation teste directement les valeurs produites par ton code.</p>
                  <ul className="criteria-list">
                    {exercise.checks.map((check, checkIndex) => (
                      <li key={checkIndex}><ListChecks size={15} /><span>{checkLabel(check)}</span></li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>

          {showSolution && (
            <section className="solution-card">
              <div className="solution-head">
                <div>
                  <p className="kicker">Solution de référence</p>
                  <h3>À comparer avec ton code</h3>
                </div>
                <button className="btn btn-primary sm" onClick={loadSolution}><Check size={15} /> Charger dans l’éditeur</button>
              </div>
              <pre className="solution-code"><code>{exercise.solution}</code></pre>
              {exercise.solutionNote && <p className="mini-note">{exercise.solutionNote}</p>}
            </section>
          )}

          <VerifyPanel
            checks={exercise.checks}
            buildDocument={(runId) =>
              buildCheckDocument({
                code,
                language: exercise.language,
                previewHTML: exercise.previewHTML,
                previewCSS: exercise.previewCSS,
                framework: exercise.framework,
                checks: exercise.checks,
                runId,
              })
            }
            onComplete={handleComplete}
            label="Vérifier l’exercice"
          />

          {done && (
            <div className="completion-banner">
              <CheckCircle2 size={22} />
              <div>
                <strong>Exercice validé, +25 XP</strong>
                <span>Tu peux revoir ta solution ou enchaîner sur le suivant.</span>
              </div>
              {next ? <a className="btn btn-primary sm" href={`#/exercice/${next.id}`}>Suivant <ArrowRight size={15} /></a> : <a className="btn btn-primary sm" href={`#/quiz/${module.id}`}>Quiz du module <Trophy size={15} /></a>}
            </div>
          )}

          <footer className="work-foot">
            {previous ? <a className="btn btn-ghost" href={`#/exercice/${previous.id}`}><ArrowLeft size={16} /> {previous.title}</a> : <span />}
            <a className="btn btn-ghost" href={`#/module/${module.id}`}>Tous les exercices</a>
            {next ? <a className="btn btn-primary" href={`#/exercice/${next.id}`}>{next.title} <ArrowRight size={16} /></a> : <a className="btn btn-primary" href={`#/quiz/${module.id}`}>Passer au quiz <ArrowRight size={16} /></a>}
          </footer>
        </div>
      </div>
    </div>
  )
}

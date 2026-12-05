import { useState } from 'react'
import { AlertTriangle, ArrowLeft, ArrowRight, Check, CheckCircle2, Circle, Clock, Copy, Lightbulb, Play, Trophy } from 'lucide-react'
import { lessonById, moduleById, projectById, trackById } from '../data'
import { useProgress } from '../context/ProgressContext'
import { moduleProgress } from '../lib/stats'
import { buildProjectDocument } from '../lib/preview'
import Icon from '../components/Icon'
import ProgressBar from '../components/ProgressBar'
import PreviewFrame from '../components/PreviewFrame'

function Inline({ text }) {
  const parts = String(text).split(/(`[^`]+`)/g)
  return (
    <>
      {parts.map((part, index) =>
        part.startsWith('`') && part.endsWith('`') ? <code key={index}>{part.slice(1, -1)}</code> : <span key={index}>{part}</span>,
      )}
    </>
  )
}

function CodeBlock({ block }) {
  const [copied, setCopied] = useState(false)
  const lines = block.code.split('\n').length

  async function copy() {
    try {
      await navigator.clipboard.writeText(block.code)
      setCopied(true)
      setTimeout(() => setCopied(false), 1600)
    } catch {
      /* presse-papiers indisponible */
    }
  }

  return (
    <div className="code-block">
      <div className="code-block-bar">
        <span className="code-lang">{block.lang || 'code'}</span>
        <span className="code-title">{block.title}</span>
        <button className="icon-btn tiny" onClick={copy} title="Copier le code">{copied ? <Check size={14} /> : <Copy size={14} />}</button>
      </div>
      <pre style={{ maxHeight: Math.min(460, 80 + lines * 20) }}><code>{block.code}</code></pre>
    </div>
  )
}

function Block({ block }) {
  if (block.type === 'p') return <p className="lesson-p"><Inline text={block.text} /></p>
  if (block.type === 'h') return <h2 className="lesson-h">{block.text}</h2>
  if (block.type === 'code') return <CodeBlock block={block} />
  if (block.type === 'list') {
    return (
      <ul className="lesson-ul">
        {block.items.map((item) => <li key={item}><Inline text={item} /></li>)}
      </ul>
    )
  }
  if (block.type === 'tip') return <div className="callout tip"><Lightbulb size={18} /><p><Inline text={block.text} /></p></div>
  if (block.type === 'warn') return <div className="callout warn"><AlertTriangle size={18} /><p><Inline text={block.text} /></p></div>
  if (block.type === 'demo') {
    return (
      <div className="lesson-demo">
        <div className="lesson-demo-head"><Play size={15} /> {block.title || 'Aperçu interactif'}</div>
        <PreviewFrame
          doc={buildProjectDocument({ html: block.html, css: block.css, js: block.js, title: block.title || 'Démo' })}
          title={block.title || 'Démo'}
          height={360}
        />
      </div>
    )
  }
  return null
}

export default function Lesson({ lessonId }) {
  const { progress, markLesson } = useProgress()
  const lesson = lessonById[lessonId]

  if (!lesson) {
    return (
      <div className="empty-page">
        <h1>Leçon introuvable</h1>
        <p>Cette leçon n’existe pas ou a été déplacé.</p>
        <a className="btn btn-primary" href="#/cours">Retour aux cours</a>
      </div>
    )
  }

  const module = moduleById[lesson.moduleId]
  const track = trackById[module.trackId]
  const done = progress.lessons?.[lesson.id]?.done
  const index = module.lessons.findIndex((item) => item.id === lesson.id)
  const previous = module.lessons[index - 1]
  const next = module.lessons[index + 1]
  const project = module.projectId ? projectById[module.projectId] : null
  const result = moduleProgress(module, progress)

  return (
    <div className="lesson-page">
      <a className="back-link" href={`#/module/${module.id}`}><ArrowLeft size={16} /> {module.title}</a>

      <div className="lesson-layout">
        <article className="lesson-content">
          <header className="lesson-head">
            <div className="lesson-head-meta">
              <span className="track-tag" style={{ '--accent': track.color }}><Icon name={track.icon} size={14} /> {track.title}</span>
              <span className="soft-chip"><Clock size={13} /> {lesson.duration}</span>
              <span className="soft-chip">Leçon {index + 1} / {module.lessons.length}</span>
            </div>
            <h1>{lesson.title}</h1>
            <p className="lesson-intro">{module.title} · {module.level}</p>
            <div className="lesson-head-actions">
              <button className={`btn ${done ? 'btn-ghost' : 'btn-primary'}`} onClick={() => markLesson(lesson.id)} disabled={done}>
                {done ? <><CheckCircle2 size={17} /> Leçon terminée</> : <><Check size={17} /> Marquer comme terminé</>}
              </button>
              <span className="mini-note">+10 XP</span>
            </div>
          </header>

          <div className="lesson-body">
            {lesson.blocks.map((block, blockIndex) => <Block key={blockIndex} block={block} />)}
          </div>

          <footer className="lesson-foot">
            {previous ? (
              <a className="btn btn-ghost" href={`#/lecon/${previous.id}`}><ArrowLeft size={16} /> {previous.title}</a>
            ) : <span />}
            {next ? (
              <a className="btn btn-primary" href={`#/lecon/${next.id}`}>{next.title} <ArrowRight size={16} /></a>
            ) : (
              <a className="btn btn-primary" href={`#/module/${module.id}`}>Voir les exercices <ArrowRight size={16} /></a>
            )}
          </footer>
        </article>

        <aside className="lesson-aside">
          <div className="aside-card">
            <p className="kicker">Progression du module</p>
            <div className="aside-progress">
              <strong>{result.percent}%</strong>
              <ProgressBar value={result.percent} gradient={track.gradient} size="sm" />
            </div>
            <p className="aside-sub">{result.done} / {result.total} étapes validées</p>
          </div>

          <div className="aside-card">
            <p className="kicker">Dans ce module</p>
            <div className="aside-lessons">
              {module.lessons.map((item, itemIndex) => {
                const itemDone = progress.lessons?.[item.id]?.done
                return (
                  <a key={item.id} className={`aside-lesson ${item.id === lesson.id ? 'current' : ''}`} href={`#/lecon/${item.id}`}>
                    <span>{itemDone ? <CheckCircle2 size={15} /> : <Circle size={15} />}</span>
                    <span><strong>{itemIndex + 1}. {item.title}</strong><small>{item.duration}</small></span>
                  </a>
                )
              })}
            </div>
          </div>

          <div className="aside-card">
            <p className="kicker">Pour pratiquer</p>
            <a className="aside-link" href={`#/quiz/${module.id}`}><Trophy size={16} /> Quiz du module <ArrowRight size={14} /></a>
            {project && <a className="aside-link" href={`#/projet/${project.id}`}><Play size={16} /> {project.title} <ArrowRight size={14} /></a>}
            <a className="aside-link" href={`#/module/${module.id}`}><CheckCircle2 size={16} /> Les {module.exercises.length} exercices <ArrowRight size={14} /></a>
          </div>
        </aside>
      </div>
    </div>
  )
}

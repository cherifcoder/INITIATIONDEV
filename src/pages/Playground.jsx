import { useEffect, useMemo, useState } from 'react'
import {
  Check,
  Code2,
  Copy,
  FileCode2,
  Monitor,
  Play,
  RotateCcw,
  Sparkles,
  Terminal,
  Wand2,
} from 'lucide-react'
import { loadDraft, saveDraft } from '../lib/drafts'
import { PROJECT_FILES, frameworkLabel } from '../lib/labels'
import { buildProjectDocument } from '../lib/preview'
import CodeEditor from '../components/CodeEditor'
import PreviewFrame from '../components/PreviewFrame'

const TEMPLATES = [
  {
    id: 'base',
    label: 'Page de base',
    framework: '',
    files: {
      html: `<header class="bar">
  <strong>Mon bac à sable</strong>
  <span>InitiaDev</span>
</header>

<main class="stage">
  <h1>Bonjour 👋</h1>
  <p>Modifie le HTML, le CSS ou le JavaScript à gauche : l’aperçu se met à jour automatiquement.</p>
  <button id="action" class="cta">Clique-moi</button>
  <p id="output" class="output">En attente…</p>
</main>`,
      css: `:root { color-scheme: dark; }
body {
  margin: 0;
  font-family: Inter, system-ui, sans-serif;
  background: #0b1120;
  color: #e2e8f0;
}
.bar {
  display: flex;
  justify-content: space-between;
  padding: 14px 20px;
  border-bottom: 1px solid rgba(148, 163, 184, 0.2);
  color: #94a3b8;
  font-size: 13px;
}
.stage { padding: 48px 24px; max-width: 640px; }
h1 { margin: 0 0 12px; font-size: 40px; }
p { color: #cbd5e1; line-height: 1.6; }
.cta {
  border: 0;
  border-radius: 12px;
  padding: 12px 18px;
  font-weight: 700;
  background: #e07a5f;
  color: #fffaf5;
  cursor: pointer;
}
.cta:hover { filter: brightness(1.06); }
.output { font-family: "JetBrains Mono", monospace; color: #81b29a; }`,
      js: `const button = document.querySelector('#action');
const output = document.querySelector('#output');
let clicks = 0;

button.addEventListener('click', () => {
  clicks += 1;
  output.textContent = \`Cliqué \${clicks} fois.\`;
});

console.log('Playground prêt !');`,
    },
  },
  {
    id: 'bootstrap',
    label: 'Carte Bootstrap',
    framework: 'bootstrap',
    files: {
      html: `<div class="container py-5">
  <div class="row g-4">
    <div class="col-md-6">
      <div class="card shadow-sm h-100">
        <div class="card-body">
          <span class="badge text-bg-primary mb-2">Bootstrap 5</span>
          <h2 class="h4">Une carte responsive</h2>
          <p class="text-body-secondary">La grille et les composants sont chargés depuis le CDN.</p>
          <button class="btn btn-primary">Action</button>
        </div>
      </div>
    </div>
    <div class="col-md-6">
      <div class="card border-0 bg-dark text-white h-100">
        <div class="card-body">
          <h2 class="h4">Composants prêts</h2>
          <p class="text-white-50">Essaie alert, modal, navbar ou accordion.</p>
          <div class="progress" role="progressbar" aria-valuenow="72" aria-valuemin="0" aria-valuemax="100">
            <div class="progress-bar bg-success" style="width: 72%">72%</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>`,
      css: `.card { transition: transform 0.25s ease, box-shadow 0.25s ease; }
.card:hover { transform: translateY(-4px); box-shadow: 0 1rem 2.5rem rgba(15, 23, 42, 0.18); }`,
      js: `document.querySelectorAll('.btn').forEach((button) => {
  button.addEventListener('click', () => console.log('Bouton Bootstrap cliqué'));
});
console.log('Bootstrap chargé');`,
    },
  },
  {
    id: 'tailwind',
    label: 'Carte Tailwind',
    framework: 'tailwind',
    files: {
      html: `<div class="min-h-screen bg-slate-950 text-white flex items-center justify-center p-8">
  <div class="w-full max-w-md rounded-3xl border border-white/15 bg-white/10 p-8 backdrop-blur">
    <p class="text-xs font-semibold uppercase tracking-[0.3em] text-teal-300">Tailwind CSS</p>
    <h1 class="mt-4 text-3xl font-bold leading-tight">Compose sans quitter le navigateur.</h1>
    <p class="mt-4 text-sm leading-relaxed text-slate-300">
      Les classes utilitaires sont disponibles immédiatement. Ajoute, retire, teste.
    </p>
    <button id="boost" class="mt-6 w-full rounded-xl bg-teal-400 px-5 py-3 font-semibold text-slate-950 transition hover:bg-teal-300">
      Compter les clics
    </button>
    <p id="count" class="mt-3 text-center text-sm text-teal-200">0 clic</p>
  </div>
</div>`,
      css: '',
      js: `const button = document.querySelector('#boost');
const count = document.querySelector('#count');
let clicks = 0;

button.addEventListener('click', () => {
  clicks += 1;
  count.textContent = clicks + (clicks > 1 ? ' clics' : ' clic');
});
console.log('Tailwind prêt');`,
    },
  },
  {
    id: 'animation',
    label: 'Animation CSS',
    framework: '',
    files: {
      html: `<main class="scene">
  <div class="orbit" id="orbit">
    <span class="moon"></span>
  </div>
  <button id="toggle" class="toggle">Mettre en pause</button>
  <p class="hint">Une animation CSS pure, pilotée par JavaScript.</p>
</main>`,
      css: `body {
  margin: 0;
  min-height: 100vh;
  display: grid;
  place-items: center;
  background: radial-gradient(circle at 50% 40%, #111c33, #070b14 70%);
  font-family: Inter, system-ui, sans-serif;
  color: #cbd5e1;
}
.scene { display: grid; justify-items: center; gap: 28px; }
.orbit {
  width: 220px;
  height: 220px;
  border: 1px dashed rgba(94, 234, 212, 0.35);
  border-radius: 50%;
  position: relative;
  animation: spin 5s linear infinite;
}
.moon {
  position: absolute;
  top: -12px;
  left: calc(50% - 12px);
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: #e07a5f;
  box-shadow: 0 0 30px #e07a5f;
}
.toggle {
  border: 1px solid rgba(148, 163, 184, 0.35);
  background: rgba(15, 23, 42, 0.8);
  color: #e2e8f0;
  padding: 10px 18px;
  border-radius: 999px;
  cursor: pointer;
}
.hint { font-size: 13px; color: #94a3b8; }
@keyframes spin { to { transform: rotate(360deg); } }`,
      js: `const orbit = document.querySelector('#orbit');
const toggle = document.querySelector('#toggle');

toggle.addEventListener('click', () => {
  const paused = orbit.style.animationPlayState === 'paused';
  orbit.style.animationPlayState = paused ? 'running' : 'paused';
  toggle.textContent = paused ? 'Mettre en pause' : 'Reprendre';
  console.log(paused ? 'Animation reprise' : 'Animation en pause');
});`,
    },
  },
]

function initialDraft() {
  const saved = loadDraft('playground', 'current', null)
  if (saved && saved.files && typeof saved.files === 'object') {
    return {
      files: { ...TEMPLATES[0].files, ...saved.files },
      framework: saved.framework ?? '',
      templateId: saved.templateId || 'base',
    }
  }
  return { files: { ...TEMPLATES[0].files }, framework: '', templateId: 'base' }
}

export default function Playground() {
  const initial = useMemo(initialDraft, [])
  const [files, setFiles] = useState(initial.files)
  const [previewFiles, setPreviewFiles] = useState(initial.files)
  const [framework, setFramework] = useState(initial.framework)
  const [templateId, setTemplateId] = useState(initial.templateId)
  const [activeFile, setActiveFile] = useState('html')
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    saveDraft('playground', 'current', { files, framework, templateId })
  }, [files, framework, templateId])

  useEffect(() => {
    const timer = setTimeout(() => setPreviewFiles(files), 520)
    return () => clearTimeout(timer)
  }, [files])

  const previewDoc = useMemo(
    () =>
      buildProjectDocument({
        html: previewFiles.html,
        css: previewFiles.css,
        js: previewFiles.js,
        framework: framework || null,
        title: 'Playground',
        showConsole: true,
      }),
    [previewFiles, framework],
  )

  const fileMeta = PROJECT_FILES.find((file) => file.key === activeFile) || PROJECT_FILES[0]
  const template = TEMPLATES.find((item) => item.id === templateId) || TEMPLATES[0]

  function applyTemplate(nextTemplate) {
    setFiles({ ...nextTemplate.files })
    setPreviewFiles({ ...nextTemplate.files })
    setFramework(nextTemplate.framework)
    setTemplateId(nextTemplate.id)
    setActiveFile('html')
  }

  async function copyActive() {
    try {
      await navigator.clipboard.writeText(files[activeFile] || '')
      setCopied(true)
      setTimeout(() => setCopied(false), 1600)
    } catch {
      /* presse-papiers indisponible */
    }
  }

  return (
    <div className="playground-page">
      <header className="playground-hero">
        <div>
          <span className="eyebrow"><Terminal size={14} /> Bac à sable</span>
          <h1>Playground</h1>
          <p>
            HTML, CSS, JavaScript, Bootstrap et Tailwind dans un seul espace. Écris, exécute, observe la console et
            garde ton brouillon automatiquement.
          </p>
          <div className="page-hero-meta">
            <span><Monitor size={15} /> Aperçu live</span>
            <span><Terminal size={15} /> Console intégrée</span>
            <span><Sparkles size={15} /> Sauvegarde locale</span>
          </div>
        </div>
        <div className="playground-controls">
          <label>
            <span>Modèle</span>
            <select value={templateId} onChange={(event) => applyTemplate(TEMPLATES.find((item) => item.id === event.target.value) || TEMPLATES[0])}>
              {TEMPLATES.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}
            </select>
          </label>
          <label>
            <span>Framework</span>
            <select value={framework} onChange={(event) => setFramework(event.target.value)}>
              <option value="">HTML · CSS · JS</option>
              <option value="bootstrap">Bootstrap 5</option>
              <option value="tailwind">Tailwind CSS</option>
            </select>
          </label>
        </div>
      </header>

      <div className="workspace-toolbar project-toolbar">
        <div className="file-tabs" role="tablist" aria-label="Fichiers du playground">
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
          <span className="soft-chip">{frameworkLabel(framework)}</span>
          <button className="icon-btn" onClick={copyActive} title={`Copier ${fileMeta.label}`}>
            {copied ? <Check size={16} /> : <Copy size={16} />}
          </button>
          <button className="icon-btn" onClick={() => applyTemplate(template)} title="Réinitialiser le modèle"><RotateCcw size={16} /></button>
          <button className="btn btn-primary sm" onClick={() => setPreviewFiles({ ...files })}><Play size={15} /> Exécuter</button>
        </div>
      </div>

      <div className="workspace playground-workspace">
        <div className="workspace-pane editor-pane">
          <CodeEditor
            value={files[activeFile]}
            onChange={(value) => setFiles((previous) => ({ ...previous, [activeFile]: value }))}
            language={fileMeta.language}
            height="100%"
            ariaLabel={`Éditeur ${fileMeta.label}`}
          />
        </div>
        <div className="workspace-pane preview-pane">
          <div className="pane-tabs">
            <span className="pane-tab-static"><Monitor size={14} /> Aperçu live</span>
            <span className="pane-hint">Mise à jour auto · {fileMeta.label}</span>
          </div>
          <PreviewFrame doc={previewDoc} title="Playground" height="100%" />
        </div>
      </div>

      <section className="playground-tips">
        <article><span><Code2 size={18} /></span><div><strong>Trois fichiers synchronisés</strong><p>HTML, CSS et JS sont assemblés dans un document unique à chaque exécution.</p></div></article>
        <article><span><Terminal size={18} /></span><div><strong>Console intégrée</strong><p>Les <code>console.log</code> et les erreurs s’affichent dans l’aperçu, en bas.</p></div></article>
        <article><span><Wand2 size={18} /></span><div><strong>Quatre modèles</strong><p>Pars d’une page, d’une carte Bootstrap, d’une carte Tailwind ou d’une animation.</p></div></article>
      </section>
    </div>
  )
}

import { useState } from 'react'
import {
  ArrowRight,
  Award,
  BadgeCheck,
  BookOpen,
  CheckCircle2,
  Eye,
  FolderKanban,
  GraduationCap,
  ListChecks,
  Lock,
  Printer,
  Sparkles,
  Trophy,
  UserRound,
} from 'lucide-react'
import { stats, tracks } from '../data'
import { useProgress } from '../context/ProgressContext'
import { overallProgress } from '../lib/stats'
import ProgressBar from '../components/ProgressBar'

function certificateId(name, startedAt) {
  const initials = (name || 'APP').replace(/[^a-zA-ZÀ-ÿ]/g, '').slice(0, 3).toUpperCase() || 'APP'
  const year = new Date(startedAt || Date.now()).getFullYear()
  const stamp = String(Math.abs(Math.floor((new Date(startedAt || Date.now()).getTime() || Date.now()) / 86400000)) % 10000).padStart(4, '0')
  return `INITIA-${year}-${initials}-${stamp}`
}

export default function Certificate() {
  const { progress, profile, level, updateProfile } = useProgress()
  const [preview, setPreview] = useState(false)
  const overall = overallProgress(progress)
  const complete = overall.percent >= 100
  const name = profile.name.trim()
  const showSheet = complete || preview
  const delivered = new Date().toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })

  const requirements = [
    { id: 'lessons', label: 'Leçons terminées', done: overall.lessons, total: stats.lessons, icon: BookOpen },
    { id: 'exercises', label: 'Exercices validés', done: overall.exercises, total: stats.exercises, icon: ListChecks },
    { id: 'quizzes', label: 'Quiz complétés', done: overall.quizzes, total: stats.quizzes, icon: Trophy },
    { id: 'projects', label: 'Projets terminés', done: overall.projects, total: stats.projects, icon: FolderKanban },
  ]

  return (
    <div className="certificate-page">
      <header className="page-hero no-print">
        <div>
          <span className="eyebrow"><Award size={14} /> Objectif final</span>
          <h1>Ton certificat InitiaDev.</h1>
          <p>
            Valide l’intégralité des leçons, exercices, quiz et projets des {tracks.length} parcours pour débloquer ton
            certificat. Tu peux en prévisualiser le rendu à tout moment.
          </p>
          <div className="page-hero-meta">
            <span><GraduationCap size={15} /> {overall.done} / {overall.total} étapes</span>
            <span><Sparkles size={15} /> {progress.xp || 0} XP</span>
            <span>{complete ? <><BadgeCheck size={15} /> Certificat débloqué</> : <><Lock size={15} /> {overall.percent}% complété</>}</span>
          </div>
        </div>
        <div className="overall-card">
          <p className="kicker">Déblocage</p>
          <strong>{overall.percent}%</strong>
          <ProgressBar value={overall.percent} gradient="linear-gradient(90deg,#5eead4,#818cf8)" />
          <span>{complete ? 'Toutes les étapes sont validées' : `Encore ${overall.total - overall.done} étapes`}</span>
        </div>
      </header>

      <div className="certificate-toolbar no-print">
        <label className="field certificate-name">
          <span><UserRound size={14} /> Nom affiché sur le certificat</span>
          <input
            value={profile.name}
            onChange={(event) => updateProfile({ name: event.target.value })}
            placeholder="Ton prénom et ton nom"
            maxLength={48}
          />
        </label>
        <div className="certificate-actions">
          {complete ? (
            <button className="btn btn-primary" onClick={() => window.print()}><Printer size={17} /> Imprimer / PDF</button>
          ) : (
            <>
              <button className="btn btn-ghost" onClick={() => setPreview((value) => !value)}>
                {preview ? <Lock size={16} /> : <Eye size={16} />} {preview ? 'Masquer l’aperçu' : 'Voir un aperçu'}
              </button>
              <span className="mini-note">Le téléchargement se débloque à 100 %.</span>
            </>
          )}
        </div>
      </div>

      {!complete && (
        <section className="certificate-locked no-print">
          <div className="certificate-lock-head">
            <span className="certificate-lock-icon"><Lock size={24} /></span>
            <div>
              <p className="kicker">Certificat verrouillé</p>
              <h2>Il reste {overall.total - overall.done} étapes à valider</h2>
              <p>Chaque catégorie doit être complétée à 100 %. L’aperçu ci-dessous porte un filigrane.</p>
            </div>
          </div>
          <div className="certificate-req-grid">
            {requirements.map((item) => {
              const ItemIcon = item.icon
              const percent = item.total ? Math.round((item.done / item.total) * 100) : 0
              return (
                <article className={`certificate-req ${percent === 100 ? 'done' : ''}`} key={item.id}>
                  <div className="certificate-req-head">
                    <span><ItemIcon size={16} /> {item.label}</span>
                    <strong>{item.done} / {item.total}</strong>
                  </div>
                  <ProgressBar value={percent} gradient={percent === 100 ? 'linear-gradient(90deg,#34d399,#5eead4)' : 'linear-gradient(90deg,#818cf8,#5eead4)'} size="sm" />
                  <span className="mini-note">{percent}%</span>
                </article>
              )
            })}
          </div>
          <div className="certificate-lock-actions">
            <a className="btn btn-primary" href="#/cours">Continuer les cours <ArrowRight size={16} /></a>
            <a className="btn btn-ghost" href="#/progression">Voir ma progression</a>
          </div>
        </section>
      )}

      {showSheet && (
        <article className={`certificate-sheet ${complete ? 'official' : 'preview'}`}>
          {!complete && <span className="cert-watermark">APERÇU</span>}
          <div className="cert-frame">
            <header className="cert-head">
              <div className="cert-brand">
                <span className="cert-brand-mark"><Award size={22} /></span>
                <span className="cert-brand-text">Initia<em>Dev</em></span>
              </div>
              <span className="cert-tag">Certificat de réussite</span>
            </header>

            <div className="cert-body">
              <p className="cert-kicker">Ce certificat est décerné à</p>
              <h2 className="cert-name">{name || 'Ton prénom et ton nom'}</h2>
              <p className="cert-text">
                pour avoir suivi et validé le programme complet InitiaDev 2026 : HTML, CSS, JavaScript, Bootstrap et
                Tailwind CSS, du niveau débutant au niveau expert.
              </p>

              <div className="cert-stats">
                <div><strong>{stats.tracks}</strong><span>parcours</span></div>
                <div><strong>{stats.modules}</strong><span>modules</span></div>
                <div><strong>{stats.exercises}</strong><span>exercices</span></div>
                <div><strong>{stats.projects}</strong><span>projets</span></div>
                <div><strong>{progress.xp || 0}</strong><span>XP</span></div>
              </div>

              <div className="cert-bottom">
                <div className="cert-meta">
                  <span>Niveau final</span>
                  <strong>{level.name}</strong>
                </div>
                <div className="cert-seal" aria-hidden="true">
                  <Award size={30} />
                  <span>INITIA<br />2026</span>
                </div>
                <div className="cert-meta right">
                  <span>Délivré le</span>
                  <strong>{delivered}</strong>
                </div>
              </div>

              <footer className="cert-foot">
                <span>InitiaDev · Plateforme d’apprentissage du développement web</span>
                <span className="cert-code">N° {certificateId(name, progress.startedAt)}</span>
              </footer>
            </div>
          </div>
        </article>
      )}

      {!complete && !preview && (
        <p className="certificate-footnote no-print">
          <CheckCircle2 size={14} /> Astuce : la prévisualisation ne modifie pas ta progression. Continue à valider les
          étapes pour obtenir la version officielle imprimable.
        </p>
      )}
    </div>
  )
}

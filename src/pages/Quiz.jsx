import { useEffect, useMemo, useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  CircleHelp,
  RotateCcw,
  Sparkles,
  Target,
  Trophy,
  XCircle,
} from 'lucide-react'
import { moduleById, quizByModuleId, trackById } from '../data'
import { useProgress } from '../context/ProgressContext'
import Icon from '../components/Icon'
import ProgressBar from '../components/ProgressBar'

const letters = ['A', 'B', 'C', 'D', 'E', 'F']

function emptyAnswers(total) {
  return Array.from({ length: total }, () => null)
}

export default function Quiz({ moduleId }) {
  const { progress, markQuiz } = useProgress()
  const module = moduleById[moduleId]
  const quiz = quizByModuleId[moduleId]
  const track = module ? trackById[module.trackId] : null

  const [stage, setStage] = useState('intro')
  const [index, setIndex] = useState(0)
  const [selected, setSelected] = useState(null)
  const [answers, setAnswers] = useState(() => emptyAnswers(quiz?.questions.length || 0))
  const [revealed, setRevealed] = useState(false)

  useEffect(() => {
    setStage('intro')
    setIndex(0)
    setSelected(null)
    setRevealed(false)
    setAnswers(emptyAnswers(quiz?.questions.length || 0))
  }, [quiz])

  const score = useMemo(
    () => answers.reduce((sum, answer, questionIndex) => (answer === quiz?.questions[questionIndex]?.answer ? sum + 1 : sum), 0),
    [answers, quiz],
  )

  if (!module || !quiz || !track) {
    return (
      <div className="empty-page">
        <h1>Quiz introuvable</h1>
        <p>Ce quiz n’existe pas ou a été déplacé.</p>
        <a className="btn btn-primary" href="#/cours">Retour aux cours</a>
      </div>
    )
  }

  const total = quiz.questions.length
  const record = progress.quizzes?.[module.id]
  const percent = total ? Math.round((score / total) * 100) : 0
  const question = quiz.questions[index]

  function start() {
    setStage('playing')
    setIndex(0)
    setSelected(null)
    setRevealed(false)
    setAnswers(emptyAnswers(total))
  }

  function nextQuestion() {
    if (index < total - 1) {
      setIndex(index + 1)
      setSelected(null)
      setRevealed(false)
      return
    }
    const finalAnswers = answers.map((answer, answerIndex) => (answerIndex === index ? selected : answer))
    const finalScore = finalAnswers.reduce((sum, answer, answerIndex) => (answer === quiz.questions[answerIndex].answer ? sum + 1 : sum), 0)
    setAnswers(finalAnswers)
    markQuiz(module.id, finalScore, total)
    setStage('result')
  }

  function validate() {
    if (selected == null) return
    setAnswers((previous) => previous.map((answer, answerIndex) => (answerIndex === index ? selected : answer)))
    setRevealed(true)
  }

  return (
    <div className="quiz-page">
      <a className="back-link" href={`#/module/${module.id}`}><ArrowLeft size={16} /> {module.title}</a>

      <header className="quiz-hero" style={{ '--accent': track.color }}>
        <div className="quiz-hero-main">
          <span className="work-icon" style={{ background: track.gradient }}><Icon name={module.icon} size={26} /></span>
          <div>
            <span className="eyebrow">Quiz du module · {track.title}</span>
            <h1>{module.title}</h1>
            <p>{total} questions pour vérifier ta compréhension. Chaque réponse est expliquée.</p>
          </div>
        </div>
        <div className="quiz-hero-side">
          <span className="soft-chip"><CircleHelp size={14} /> {total} questions</span>
          {record?.done && <span className="level-pill done"><Trophy size={13} /> Meilleur score : {record.best}%</span>}
        </div>
      </header>

      {stage === 'intro' && (
        <section className="quiz-intro">
          <span className="quiz-intro-icon"><Trophy size={34} /></span>
          <p className="kicker">Prêt pour le test ?</p>
          <h2>{record?.done ? 'Améliore ton meilleur score' : 'Valide tes acquis du module'}</h2>
          <p>
            Réponds aux {total} questions à ton rythme. Tu découvres l’explication après chaque réponse, puis un bilan
            détaillé à la fin. Le quiz vaut <strong>60 XP</strong> la première fois.
          </p>
          <div className="quiz-intro-meta">
            <span><Target size={15} /> {total} questions</span>
            <span><Sparkles size={15} /> Corrections expliquées</span>
            <span><Trophy size={15} /> {record?.done ? `${record.best}% de réussite` : 'Badge de module'}</span>
          </div>
          <button className="btn btn-primary lg" onClick={start}>
            {record?.done ? 'Refaire le quiz' : 'Commencer le quiz'} <ArrowRight size={18} />
          </button>
        </section>
      )}

      {stage === 'playing' && (
        <section className="quiz-play">
          <div className="quiz-play-head">
            <div>
              <p className="kicker">Question {index + 1} / {total}</p>
              <div className="quiz-progress-line">
                <ProgressBar value={Math.round(((index + (revealed ? 1 : 0)) / total) * 100)} gradient={track.gradient} size="sm" />
                <span>{index + (revealed ? 1 : 0)} / {total}</span>
              </div>
            </div>
            <span className="soft-chip"><CheckCircle2 size={14} /> Score {answers.filter((answer, answerIndex) => answer != null && answer === quiz.questions[answerIndex].answer).length}</span>
          </div>

          <div className="quiz-question-card">
            <h2>{question.question}</h2>
            <div className="quiz-options">
              {question.options.map((option, optionIndex) => {
                const isSelected = selected === optionIndex
                const isCorrect = question.answer === optionIndex
                let stateClass = ''
                if (revealed && isCorrect) stateClass = 'correct'
                else if (revealed && isSelected && !isCorrect) stateClass = 'wrong'
                else if (!revealed && isSelected) stateClass = 'selected'
                return (
                  <button
                    key={optionIndex}
                    className={`quiz-option ${stateClass}`}
                    onClick={() => !revealed && setSelected(optionIndex)}
                    disabled={revealed}
                  >
                    <span className="quiz-letter">{letters[optionIndex]}</span>
                    <span>{option}</span>
                    {revealed && isCorrect && <CheckCircle2 size={18} />}
                    {revealed && isSelected && !isCorrect && <XCircle size={18} />}
                  </button>
                )
              })}
            </div>

            {revealed && (
              <div className={`quiz-explain ${selected === question.answer ? 'ok' : 'ko'}`}>
                {selected === question.answer ? <CheckCircle2 size={20} /> : <XCircle size={20} />}
                <div>
                  <strong>{selected === question.answer ? 'Bonne réponse !' : 'Pas tout à fait.'}</strong>
                  <p>{question.explain}</p>
                </div>
              </div>
            )}

            <div className="quiz-actions">
              {!revealed ? (
                <button className="btn btn-primary" onClick={validate} disabled={selected == null}>
                  Valider ma réponse <ArrowRight size={16} />
                </button>
              ) : (
                <button className="btn btn-primary" onClick={nextQuestion}>
                  {index === total - 1 ? 'Voir mon résultat' : 'Question suivante'} <ArrowRight size={16} />
                </button>
              )}
              <span className="mini-note">{revealed ? 'Explication affichée' : 'Choisis une réponse puis valide'}</span>
            </div>
          </div>
        </section>
      )}

      {stage === 'result' && (
        <section className="quiz-result">
          <div className="quiz-score-card">
            <span className={`quiz-score-ring ${percent >= 60 ? 'ok' : 'ko'}`}>
              <strong>{percent}%</strong>
              <span>{score} / {total}</span>
            </span>
            <div>
              <p className="kicker">Bilan du quiz</p>
              <h2>{percent === 100 ? 'Sans faute, impressionnant !' : percent >= 80 ? 'Excellent travail !' : percent >= 60 ? 'Bien joué, tu progresses.' : 'Encore un effort, révise et recommence.'}</h2>
              <p>
                {percent >= 60
                  ? 'Le module est validé côté quiz. Continue avec les exercices et le projet pour ancrer les acquis.'
                  : 'Relis les leçons du module, puis retente le quiz : se tromper fait partie de l’apprentissage.'}
              </p>
              <div className="quiz-result-actions">
                <button className="btn btn-primary" onClick={start}><RotateCcw size={16} /> Recommencer</button>
                <a className="btn btn-ghost" href={`#/module/${module.id}`}>Retour au module <ArrowRight size={16} /></a>
              </div>
            </div>
          </div>

          <div className="quiz-review">
            <div className="section-head">
              <div>
                <p className="kicker">Correction détaillée</p>
                <h2>Revois chaque question</h2>
              </div>
              <span className="soft-chip">{record?.best ? `Meilleur score : ${record.best}%` : `${percent}%`}</span>
            </div>
            {quiz.questions.map((item, questionIndex) => {
              const answer = answers[questionIndex]
              const correct = answer === item.answer
              return (
                <article className={`quiz-review-item ${correct ? 'ok' : 'ko'}`} key={item.id}>
                  <span className="quiz-review-num">{String(questionIndex + 1).padStart(2, '0')}</span>
                  <div className="quiz-review-body">
                    <h3>{item.question}</h3>
                    <p className={correct ? 'answer ok' : 'answer ko'}>
                      {correct ? <CheckCircle2 size={15} /> : <XCircle size={15} />}
                      Ta réponse : <strong>{answer == null ? 'Aucune' : item.options[answer]}</strong>
                    </p>
                    {!correct && (
                      <p className="answer good">
                        <CheckCircle2 size={15} /> Bonne réponse : <strong>{item.options[item.answer]}</strong>
                      </p>
                    )}
                    <p className="quiz-review-explain">{item.explain}</p>
                  </div>
                </article>
              )
            })}
          </div>
        </section>
      )}
    </div>
  )
}

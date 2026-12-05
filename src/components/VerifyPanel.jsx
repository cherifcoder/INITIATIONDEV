import { useEffect, useRef, useState } from 'react'
import { CheckCircle2, CircleDashed, LoaderCircle, Play, XCircle } from 'lucide-react'
import { checkLabel } from '../lib/checker'

export default function VerifyPanel({ checks = [], buildDocument, onComplete, label = 'Vérifier mon code', disabled = false }) {
  const [state, setState] = useState({ runId: null, doc: '', checking: false, results: null })
  const completeRef = useRef(onComplete)
  const checksRef = useRef(checks)
  useEffect(() => { completeRef.current = onComplete }, [onComplete])
  useEffect(() => { checksRef.current = checks }, [checks])

  useEffect(() => {
    const onMessage = (event) => {
      const data = event.data
      if (!data || data.source !== 'initiadev' || data.type !== 'CHECK_RESULT') return
      setState((prev) => {
        if (data.runId !== prev.runId) return prev
        return { ...prev, checking: false, results: data.results || [], doc: '' }
      })
    }
    window.addEventListener('message', onMessage)
    return () => window.removeEventListener('message', onMessage)
  }, [])

  function run() {
    if (!checksRef.current.length) return
    const runId = `run-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
    setState({ runId, doc: buildDocument(runId), checking: true, results: null })
  }

  useEffect(() => {
    if (state.results && completeRef.current) {
      completeRef.current(state.results)
    }
  }, [state.results])

  const results = state.results
  const passed = results ? results.filter((item) => item.ok).length : 0
  const allOk = results && results.length > 0 && passed === results.length

  return (
    <div className="verify">
      <div className="verify-head">
        <div>
          <p className="kicker">Validation</p>
          <h3>{checks.length} règle{checks.length > 1 ? 's' : ''} à respecter</h3>
        </div>
        <button className="btn btn-primary" onClick={run} disabled={disabled || state.checking || !checks.length}>
          {state.checking ? <LoaderCircle size={18} className="spin" /> : <Play size={18} />}
          {state.checking ? 'Vérification…' : label}
        </button>
      </div>

      {results && (
        <div className={`verify-result ${allOk ? 'ok' : 'ko'}`}>
          <div className="verify-score">
            {allOk ? <CheckCircle2 size={22} /> : <XCircle size={22} />}
            <strong>{passed} / {results.length}</strong>
            <span>{allOk ? 'Tout est bon, bravo !' : 'Continue, tu y es presque.'}</span>
          </div>
          <ul>
            {results.map((item, index) => (
              <li key={index} className={item.ok ? 'ok' : 'ko'}>
                {item.ok ? <CheckCircle2 size={16} /> : <XCircle size={16} />}
                <span>{item.detail || 'Règle validée'}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {!results && (
        <ul className="check-list">
          {checks.map((check, index) => (
            <li key={index}>
              <CircleDashed size={15} />
              <span>{checkLabel(check)}</span>
            </li>
          ))}
        </ul>
      )}

      {state.doc && (
        <iframe
          title="Vérification du code"
          srcDoc={state.doc}
          sandbox="allow-scripts allow-forms allow-modals"
          className="check-frame"
        />
      )}
    </div>
  )
}

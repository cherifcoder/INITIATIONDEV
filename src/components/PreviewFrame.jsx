import { useState } from 'react'
import { RefreshCw } from 'lucide-react'

export default function PreviewFrame({ doc, title = 'Aperçu', height = 420, className = '', frameKey }) {
  const [reload, setReload] = useState(0)
  return (
    <div className={`preview-frame ${className}`} style={{ height }}>
      <div className="preview-bar">
        <span className="preview-dots" aria-hidden="true"><i /><i /><i /></span>
        <span className="preview-title">{title}</span>
        <button className="icon-btn tiny" onClick={() => setReload((n) => n + 1)} title="Recharger l’aperçu">
          <RefreshCw size={14} />
        </button>
      </div>
      <iframe
        key={`${reload}-${frameKey || ''}`}
        title={title}
        srcDoc={doc}
        sandbox="allow-scripts allow-forms allow-modals allow-popups"
        loading="lazy"
      />
    </div>
  )
}

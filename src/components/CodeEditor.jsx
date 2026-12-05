import CodeMirror from '@uiw/react-codemirror'
import { html as htmlLang } from '@codemirror/lang-html'
import { css as cssLang } from '@codemirror/lang-css'
import { javascript as jsLang } from '@codemirror/lang-javascript'
import { useProgress } from '../context/ProgressContext'

const extensions = {
  html: htmlLang(),
  css: cssLang(),
  javascript: jsLang(),
  js: jsLang(),
}

export default function CodeEditor({
  value,
  onChange,
  language = 'html',
  height = '100%',
  readOnly = false,
  ariaLabel = 'Éditeur de code',
}) {
  const { profile } = useProgress()
  return (
    <div className="editor-wrap" style={{ height }}>
      <CodeMirror
        value={value}
        height={height}
        theme={profile.theme === 'light' ? 'light' : 'dark'}
        extensions={[extensions[language] || extensions.html]}
        onChange={onChange}
        readOnly={readOnly}
        basicSetup={{
          lineNumbers: true,
          foldGutter: false,
          highlightActiveLine: true,
          highlightActiveLineGutter: true,
          autocompletion: true,
          bracketMatching: true,
          closeBrackets: true,
          indentOnInput: true,
          tabSize: 2,
        }}
        style={{ fontSize: 13.5 }}
        aria-label={ariaLabel}
      />
    </div>
  )
}

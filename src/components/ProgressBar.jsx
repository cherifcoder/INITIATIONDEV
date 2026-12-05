export default function ProgressBar({ value = 0, gradient, size = 'md', label }) {
  return (
    <div className={`progress ${size}`} aria-label={label || `${value} % complété`}>
      <span style={{ width: `${Math.max(0, Math.min(100, value))}%`, background: gradient }} />
    </div>
  )
}

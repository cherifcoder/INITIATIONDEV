import { useEffect, useState } from 'react'

export function navigate(to) {
  const next = to.startsWith('#') ? to : `#${to}`
  if (window.location.hash === next) return
  window.location.hash = next
}

export function currentPath() {
  return window.location.hash.replace(/^#/, '') || '/'
}

export function useHashRoute() {
  const [path, setPath] = useState(currentPath)

  useEffect(() => {
    const onChange = () => setPath(currentPath())
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [path])

  return path
}

export function parseRoute(path) {
  const clean = (path || '/').replace(/^#/, '')
  const [pathname, queryString] = clean.split('?')
  return {
    pathname: pathname || '/',
    segments: pathname.split('/').filter(Boolean),
    query: new URLSearchParams(queryString || ''),
  }
}

import { useEffect, useState } from 'react'

/**
 * Tiny hash router — the whole site is two routes, so a library would be more
 * machinery than the job needs.
 *
 * Hash routes (`#/safari`) instead of real paths so the built `dist/` keeps
 * working on any plain static host, with no rewrite rule to configure.
 * A bare fragment like `#booking` is not a route; it falls through to home.
 */
const ROUTES = ['safari']

export function parseRoute(hash = window.location.hash) {
  const name = String(hash).replace(/^#\/?/, '').split(/[?#]/)[0]
  return ROUTES.includes(name) ? name : 'home'
}

export function useRoute() {
  const [route, setRoute] = useState(() => parseRoute())

  useEffect(() => {
    const on = () => setRoute(parseRoute())
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])

  return route
}

/** Navigate to a route. `home` clears the hash without adding a history entry. */
export function navigate(route) {
  if (route === 'home') {
    if (window.location.hash) window.location.hash = ''
    else window.dispatchEvent(new HashChangeEvent('hashchange'))
    return
  }
  window.location.hash = `#/${route}`
}

import { useEffect, useState } from 'react'

const pattern = /^#\/(projects|awards|experience|certifications)\/([^/?#]+)$/

function parse() {
  const m = window.location.hash.match(pattern)
  return m ? { section: m[1], slug: decodeURIComponent(m[2]) } : null
}

/* Halaman detail dibuka lewat alamat #/<bagian>/<slug>. null = halaman utama. */
export function useRoute() {
  const [route, setRoute] = useState(parse)

  useEffect(() => {
    const onHash = () => setRoute(parse())
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  return route
}

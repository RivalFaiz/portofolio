import { useEffect, useState } from 'react'

/* Tab aktif tersimpan di URL (#projects, #awards, ...) supaya bisa dibagikan / di-bookmark.
   Kalau URL berubah dari link (mis. menu di header), halaman di-scroll ke bagian tab. */
export function useHashTab(ids, scrollTargetId) {
  const read = () => {
    const h = window.location.hash.slice(1)
    return ids.includes(h) ? h : null
  }
  const [active, setActive] = useState(() => read() ?? ids[0])

  useEffect(() => {
    const scrollToTabs = () => document.getElementById(scrollTargetId)?.scrollIntoView({ behavior: 'smooth' })
    const onHash = () => {
      const id = read()
      if (!id) return
      setActive(id)
      scrollToTabs()
    }
    if (read()) scrollToTabs() // dibuka langsung dengan #awards, dll.
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  // Klik tab: ganti tab + perbarui URL tanpa melompat
  const select = (id) => {
    setActive(id)
    history.replaceState(null, '', `#${id}`)
  }

  return [active, select]
}

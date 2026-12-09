/* Logo keahlian. Sebagian besar dari Simple Icons (lisensi CC0), digambar dengan warna merek.
   Excel, Power BI, dan MATLAB tidak tersedia di Simple Icons, jadi dibuat sederhana di sini.
   Keahlian umum (statistika, problem solving, dll.) memakai ikon garis tipis berwarna navy. */
import { siCss, siHtml5, siJavascript, siNextdotjs, siNumpy, siPandas, siPostgresql, siPython, siR, siReact, siTypescript } from 'simple-icons'

const brand = {
  css: siCss,
  html: siHtml5,
  javascript: siJavascript,
  nextjs: siNextdotjs,
  numpy: siNumpy,
  pandas: siPandas,
  postgresql: siPostgresql,
  python: siPython,
  r: siR,
  react: siReact,
  typescript: siTypescript,
}

const custom = {
  excel: {
    hex: '217346',
    svg: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="3.5" fill="#217346" />
        <path d="m8.5 7.5 7 9m0-9-7 9" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
      </>
    ),
  },
  powerbi: {
    hex: 'D9A800',
    svg: (
      <g fill="#E8B500">
        <rect x="4" y="12" width="4.2" height="9" rx="1.4" />
        <rect x="9.9" y="7.5" width="4.2" height="13.5" rx="1.4" />
        <rect x="15.8" y="3" width="4.2" height="18" rx="1.4" />
      </g>
    ),
  },
  matlab: {
    hex: 'E16737',
    svg: (
      <>
        <path d="M2.5 16.5 8 12.2l3.2 2.3L16.4 3.5 21.5 19c-2.6-2.4-4.6-3.3-6.9-2.3-1.6.7-2.4 2.2-3.6 3.8-1.6-1.6-4.4-3.3-8.5-4Z" fill="#E16737" />
        <path d="M8 12.2 11.2 14.5 16.4 3.5" stroke="#0076A8" strokeWidth="1.4" strokeLinejoin="round" fill="none" />
      </>
    ),
  },
}

const line = {
  stats: <path d="M4 20h16M7 16v-5m5 5V6m5 10v-8" />,
  puzzle: (
    <path d="M10 4.5a2 2 0 1 1 4 0V6h3.5a1 1 0 0 1 1 1v3.5H17a2 2 0 1 0 0 4h1.5V18a1 1 0 0 1-1 1H14v-1.5a2 2 0 1 0-4 0V19H6.5a1 1 0 0 1-1-1v-3.5H7a2 2 0 1 0 0-4H5.5V7a1 1 0 0 1 1-1H10V4.5Z" />
  ),
  model: <path d="M3 19c3.5 0 4.5-14 9-14s5.5 14 9 14M3 12h18" />,
  bank: <path d="M3.5 9.5 12 4.5l8.5 5M5 10v7.5m4.7-7.5v7.5m4.6-7.5v7.5M19 10v7.5M3.5 20h17" />,
  globe: <path d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm0 0c2.4 2.5 3.6 5.5 3.6 9S14.4 18.5 12 21m0-18C9.6 5.5 8.4 8.5 8.4 12s1.2 6.5 3.6 9M3.5 9h17M3.5 15h17" />,
}

export default function SkillLogo({ name }) {
  const b = brand[name]
  const c = custom[name]
  const hex = b?.hex ?? c?.hex ?? '1b2b4b'
  return (
    <span aria-hidden="true" className="flex size-7 shrink-0 items-center justify-center rounded-full" style={{ backgroundColor: `#${hex}14` }}>
      <svg viewBox="0 0 24 24" className="size-4" fill={b ? `#${b.hex}` : 'none'}>
        {b ? (
          <>
            {/* Logo JavaScript berupa kotak kuning dengan huruf berlubang; diberi alas gelap agar hurufnya terbaca */}
            {name === 'javascript' && <rect x="3" y="3" width="18" height="18" fill="#1f1f1f" />}
            <path d={b.path} />
          </>
        ) : c ? (
          c.svg
        ) : (
          <g stroke="#1b2b4b" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
            {line[name]}
          </g>
        )}
      </svg>
    </span>
  )
}

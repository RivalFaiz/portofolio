/* Ikon garis sederhana (ukuran diatur lewat className) */
const base = { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.7, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true }

export const IconMedal = ({ className = 'size-4' }) => (
  <svg {...base} className={className}>
    <circle cx="12" cy="15" r="5" />
    <path d="M8.5 11 6 3h4l2 5 2-5h4l-2.5 8" />
  </svg>
)

export const IconProjects = ({ className = 'size-4' }) => (
  <svg {...base} className={className}>
    <rect x="3.5" y="3.5" width="7" height="7" rx="1.5" />
    <rect x="13.5" y="3.5" width="7" height="7" rx="1.5" />
    <rect x="3.5" y="13.5" width="7" height="7" rx="1.5" />
    <rect x="13.5" y="13.5" width="7" height="7" rx="1.5" />
  </svg>
)

export const IconBriefcase = ({ className = 'size-4' }) => (
  <svg {...base} className={className}>
    <rect x="3" y="7" width="18" height="13" rx="2" />
    <path d="M9 7V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5V7M3 12.5h18" />
  </svg>
)

export const IconCertificate = ({ className = 'size-4' }) => (
  <svg {...base} className={className}>
    <path d="M12 3.5 14 5l2.5-.2.8 2.4 2.1 1.4-.8 2.4.8 2.4-2.1 1.4-.8 2.4L14 17l-2 1.5L10 17l-2.5.2-.8-2.4-2.1-1.4.8-2.4-.8-2.4 2.1-1.4.8-2.4L10 5z" />
    <path d="m9.5 11 1.8 1.8 3.2-3.3" />
  </svg>
)

export const IconCap = ({ className = 'size-4' }) => (
  <svg {...base} className={className}>
    <path d="m2.5 9 9.5-4.5L21.5 9 12 13.5z" />
    <path d="M6.5 11v4.5c0 1.4 2.5 3 5.5 3s5.5-1.6 5.5-3V11M21.5 9v5" />
  </svg>
)

export const IconSpark = ({ className = 'size-4' }) => (
  <svg {...base} className={className}>
    <path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6" />
  </svg>
)

export const IconInfo = ({ className = 'size-4' }) => (
  <svg {...base} className={className}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 11v5M12 8h.01" />
  </svg>
)

export const IconCode = ({ className = 'size-4' }) => (
  <svg {...base} className={className}>
    <path d="m8 8-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14" />
  </svg>
)

export const IconCalendar = ({ className = 'size-4' }) => (
  <svg {...base} className={className}>
    <rect x="3.5" y="5" width="17" height="15" rx="2" />
    <path d="M8 3v4M16 3v4M3.5 10h17" />
  </svg>
)

export const IconFlag = ({ className = 'size-4' }) => (
  <svg {...base} className={className}>
    <path d="M5 21V4M5 4h11l-2 4 2 4H5" />
  </svg>
)

export const IconBuilding = ({ className = 'size-4' }) => (
  <svg {...base} className={className}>
    <path d="M4 20h16M6 20V9l6-4 6 4v11M10 20v-5h4v5" />
  </svg>
)

export const IconTag = ({ className = 'size-4' }) => (
  <svg {...base} className={className}>
    <path d="M3.5 12.5V4.5a1 1 0 0 1 1-1h8l8 8-9 9z" />
    <circle cx="8.5" cy="8.5" r="1.2" />
  </svg>
)

export const IconPin = ({ className = 'size-4' }) => (
  <svg {...base} className={className}>
    <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z" />
    <circle cx="12" cy="10" r="2.3" />
  </svg>
)

export const IconHash = ({ className = 'size-4' }) => (
  <svg {...base} className={className}>
    <path d="M9 4 7.5 20M16.5 4 15 20M4.5 9h16M3.5 15h16" />
  </svg>
)

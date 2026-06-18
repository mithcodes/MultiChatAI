export function IconButton({ children, className = '', type = 'button', ...props }) {
  return (
    <button
      type={type}
      className={`flex items-center justify-center rounded-lg text-zinc-300 transition hover:bg-white/[0.06] ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}

function Svg({ children, className = 'h-5 w-5', viewBox = '0 0 24 24', strokeWidth = 1.8 }) {
  return (
    <svg
      viewBox={viewBox}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  )
}

export function MenuIcon(props) {
  return (
    <Svg {...props}>
      <path d="M4 7h16" />
      <path d="M4 12h16" />
      <path d="M4 17h16" />
    </Svg>
  )
}

export function PlusIcon(props) {
  return (
    <Svg {...props}>
      <path d="M12 5v14" />
      <path d="M5 12h14" />
    </Svg>
  )
}

export function SearchIcon(props) {
  return (
    <Svg {...props} strokeWidth={1.65}>
      <circle cx="10.5" cy="10.5" r="5.75" />
      <path d="M15 15l4.25 4.25" />
    </Svg>
  )
}

export function ImageIcon(props) {
  return (
    <Svg {...props}>
      <rect x="3.5" y="5" width="17" height="14" rx="2.5" />
      <circle cx="9" cy="10" r="1.5" />
      <path d="M20.5 15l-4.7-4.7a1 1 0 0 0-1.4 0L7 18" />
    </Svg>
  )
}

export function GridIcon(props) {
  return (
    <Svg {...props}>
      <circle cx="7" cy="7" r="2.2" />
      <circle cx="17" cy="7" r="2.2" />
      <circle cx="7" cy="17" r="2.2" />
      <circle cx="17" cy="17" r="2.2" />
    </Svg>
  )
}

export function SparklesIcon(props) {
  return (
    <Svg {...props}>
      <path d="M13 4l1.6 4.4L19 10l-4.4 1.6L13 16l-1.6-4.4L7 10l4.4-1.6L13 4z" />
      <path d="M5 13l.7 1.8L7.5 15.5l-1.8.7L5 18l-.7-1.8-1.8-.7 1.8-.7L5 13z" />
    </Svg>
  )
}

export function CubesIcon(props) {
  return (
    <Svg {...props}>
      <path d="M12 3l7 4v10l-7 4-7-4V7l7-4z" />
      <path d="M12 3v18" />
      <path d="M5 7l14 8" />
      <path d="M19 7L5 15" />
    </Svg>
  )
}

export function PenSquareIcon(props) {
  return (
    <Svg {...props}>
      <rect x="3.5" y="3.5" width="17" height="17" rx="3" />
      <path d="M9 15l6.8-6.8a1.8 1.8 0 1 1 2.5 2.5L11.5 17H9v-2z" />
    </Svg>
  )
}

export function CodeBracesIcon(props) {
  return (
    <Svg {...props}>
      <path d="M9 5L4 12l5 7" />
      <path d="M15 5l5 7-5 7" />
      <path d="M13 4l-2 16" />
    </Svg>
  )
}

export function FolderPlusIcon(props) {
  return (
    <Svg {...props}>
      <path d="M3.5 7.5A2.5 2.5 0 0 1 6 5h3l2 2h7a2.5 2.5 0 0 1 2.5 2.5v7A2.5 2.5 0 0 1 18 19H6a2.5 2.5 0 0 1-2.5-2.5v-9z" />
      <path d="M12 10v6" />
      <path d="M9 13h6" />
    </Svg>
  )
}

export function PaperclipIcon(props) {
  return (
    <Svg {...props}>
      <path d="M9.5 12.5l5.7-5.7a3 3 0 1 1 4.2 4.2l-8.5 8.5a5 5 0 0 1-7.1-7.1L12 4.7" />
    </Svg>
  )
}

export function BulbIcon(props) {
  return (
    <Svg {...props}>
      <path d="M9 18h6" />
      <path d="M10 21h4" />
      <path d="M12 3a6 6 0 0 0-3.8 10.6c.8.7 1.3 1.6 1.5 2.4h4.6c.2-.8.7-1.7 1.5-2.4A6 6 0 0 0 12 3z" />
    </Svg>
  )
}

export function ChevronRightIcon(props) {
  return (
    <Svg {...props}>
      <path d="M9 6l6 6-6 6" />
    </Svg>
  )
}

export function OrbitLogo(props) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={props.className || 'h-5 w-5'}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="2.4" fill="currentColor" />
      <ellipse cx="12" cy="12" rx="8.2" ry="3.9" stroke="currentColor" strokeWidth="1.7" />
      <ellipse
        cx="12"
        cy="12"
        rx="8.2"
        ry="3.9"
        stroke="currentColor"
        strokeWidth="1.7"
        transform="rotate(60 12 12)"
      />
      <ellipse
        cx="12"
        cy="12"
        rx="8.2"
        ry="3.9"
        stroke="currentColor"
        strokeWidth="1.7"
        transform="rotate(-60 12 12)"
      />
      <circle cx="18.3" cy="9.4" r="1.05" fill="currentColor" opacity="0.9" />
    </svg>
  )
}

export function AsterMark(props) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={props.className || 'h-5 w-5'}
      aria-hidden="true"
    >
      <path
        d="M12 2.5l1.8 5.7 5.7 1.8-5.7 1.8-1.8 5.7-1.8-5.7-5.7-1.8 5.7-1.8L12 2.5z"
        fill="currentColor"
        opacity="0.9"
      />
      <path
        d="M12 6.2l1.1 3.5 3.5 1.1-3.5 1.1-1.1 3.5-1.1-3.5-3.5-1.1 3.5-1.1L12 6.2z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <circle cx="18.2" cy="6" r="1.2" fill="currentColor" opacity="0.85" />
      <circle cx="6.2" cy="18" r="1" fill="currentColor" opacity="0.7" />
    </svg>
  )
}

export function ChevronDownIcon(props) {
  return (
    <Svg {...props}>
      <path d="M6 9l6 6 6-6" />
    </Svg>
  )
}

export function ShareIcon(props) {
  return (
    <Svg {...props}>
      <path d="M12 16V4" />
      <path d="M8 8l4-4 4 4" />
      <path d="M5 13v4a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-4" />
    </Svg>
  )
}

export function MoreIcon(props) {
  return (
    <Svg {...props}>
      <circle cx="5" cy="12" r="1.2" fill="currentColor" stroke="none" />
      <circle cx="12" cy="12" r="1.2" fill="currentColor" stroke="none" />
      <circle cx="19" cy="12" r="1.2" fill="currentColor" stroke="none" />
    </Svg>
  )
}

export function MicIcon(props) {
  return (
    <Svg {...props}>
      <rect x="9" y="4" width="6" height="11" rx="3" />
      <path d="M6 11a6 6 0 0 0 12 0" />
      <path d="M12 17v3" />
    </Svg>
  )
}

export function ArrowUpIcon(props) {
  return (
    <Svg {...props}>
      <path d="M12 19V5" />
      <path d="M6 11l6-6 6 6" />
    </Svg>
  )
}

export function MoonIcon(props) {
  return (
    <Svg {...props}>
      <path d="M18 14.5A7 7 0 0 1 9.5 6a7.5 7.5 0 1 0 8.5 8.5z" />
    </Svg>
  )
}

export function LayersIcon(props) {
  return (
    <Svg {...props}>
      <path d="M12 4l8 4-8 4-8-4 8-4z" />
      <path d="M4 12l8 4 8-4" />
      <path d="M4 16l8 4 8-4" />
    </Svg>
  )
}

export function GamepadIcon(props) {
  return (
    <Svg {...props}>
      <path d="M8 10H6" />
      <path d="M7 9v2" />
      <path d="M16.5 9.5h.01" />
      <path d="M18.5 11.5h.01" />
      <path d="M7.5 18l2.2-2.2a2 2 0 0 1 1.4-.6h1.8a2 2 0 0 1 1.4.6l2.2 2.2" />
      <path d="M6.2 7.5h11.6a3.2 3.2 0 0 1 3.1 3.9l-1 4.4a2.6 2.6 0 0 1-4.3 1.4l-1.9-1.7a2 2 0 0 0-1.3-.5h-.8a2 2 0 0 0-1.3.5l-1.9 1.7a2.6 2.6 0 0 1-4.3-1.4l-1-4.4a3.2 3.2 0 0 1 3.1-3.9z" />
    </Svg>
  )
}

export function GlobeIcon(props) {
  return (
    <Svg {...props}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M3.8 12h16.4" />
      <path d="M12 3.5c2.4 2.3 3.7 5.3 3.7 8.5S14.4 18.2 12 20.5C9.6 18.2 8.3 15.2 8.3 12S9.6 5.8 12 3.5z" />
    </Svg>
  )
}

export function XIcon(props) {
  return (
    <Svg {...props}>
      <path d="M6 6l12 12" />
      <path d="M18 6L6 18" />
    </Svg>
  )
}

export function SunIcon(props) {
  return (
    <Svg {...props}>
      <circle cx="12" cy="12" r="3.5" />
      <path d="M12 2.5v2.5" />
      <path d="M12 19v2.5" />
      <path d="M21.5 12H19" />
      <path d="M5 12H2.5" />
      <path d="M18.7 5.3l-1.8 1.8" />
      <path d="M7.1 16.9l-1.8 1.8" />
      <path d="M18.7 18.7l-1.8-1.8" />
      <path d="M7.1 7.1L5.3 5.3" />
    </Svg>
  )
}

export function PanelIcon(props) {
  return (
    <Svg {...props}>
      <rect x="4" y="5" width="16" height="14" rx="2.5" />
      <path d="M9 5v14" />
      <path d="M14 5v14" />
    </Svg>
  )
}

export function MessageSquareIcon(props) {
  return (
    <Svg {...props}>
      <path d="M5 6.5h14v9H11l-4 3v-3H5z" />
      <path d="M8.5 10h7" />
    </Svg>
  )
}

export function SlidersIcon(props) {
  return (
    <Svg {...props}>
      <path d="M5 7h6" />
      <path d="M15 7h4" />
      <circle cx="13" cy="7" r="1.6" />
      <path d="M5 12h3" />
      <path d="M12 12h7" />
      <circle cx="10" cy="12" r="1.6" />
      <path d="M5 17h8" />
      <path d="M17 17h2" />
      <circle cx="15" cy="17" r="1.6" />
    </Svg>
  )
}

export function FilterIcon(props) {
  return (
    <Svg {...props}>
      <path d="M4 6h16l-6 7v5l-4 2v-7z" />
    </Svg>
  )
}

export function LockIcon(props) {
  return (
    <Svg {...props}>
      <rect x="6.5" y="11" width="11" height="8.5" rx="2.5" />
      <path d="M9 11V8.8A3 3 0 0 1 12 5.8a3 3 0 0 1 3 3V11" />
    </Svg>
  )
}

export function GripVerticalIcon(props) {
  return (
    <Svg {...props} viewBox="0 0 20 20" stroke="none">
      <circle cx="7" cy="5" r="1.2" fill="currentColor" />
      <circle cx="13" cy="5" r="1.2" fill="currentColor" />
      <circle cx="7" cy="10" r="1.2" fill="currentColor" />
      <circle cx="13" cy="10" r="1.2" fill="currentColor" />
      <circle cx="7" cy="15" r="1.2" fill="currentColor" />
      <circle cx="13" cy="15" r="1.2" fill="currentColor" />
    </Svg>
  )
}

export function RefreshIcon(props) {
  return (
    <Svg {...props}>
      <path d="M20 11a8 8 0 1 0 2.1 5.4" />
      <path d="M20 4v7h-7" />
    </Svg>
  )
}

export function PencilIcon(props) {
  return (
    <Svg {...props}>
      <path d="M4 20l4.2-1 9.2-9.2a2.2 2.2 0 1 0-3.1-3.1L5.1 15.9 4 20z" />
      <path d="M12.8 7.2l4 4" />
    </Svg>
  )
}

export function TrashIcon(props) {
  return (
    <Svg {...props}>
      <path d="M4.5 7.5h15" />
      <path d="M9.5 3.8h5l.7 2.2H8.8l.7-2.2z" />
      <path d="M7 7.5l.8 11a2 2 0 0 0 2 1.8h4.4a2 2 0 0 0 2-1.8l.8-11" />
      <path d="M10 11v5" />
      <path d="M14 11v5" />
    </Svg>
  )
}

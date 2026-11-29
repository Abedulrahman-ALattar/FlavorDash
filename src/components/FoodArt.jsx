import { useId } from 'react'

const PALETTES = {
  ember: {
    from: '#3b1d0e',
    mid: '#1c0f08',
    to: '#0c0907',
    glow: '#f5a524',
    accent: '#e4572e',
    line: '#f8d9a0',
    green: '#8fa36b',
  },
  saffron: {
    from: '#3a2a0b',
    mid: '#201708',
    to: '#0d0a06',
    glow: '#f5b93a',
    accent: '#e08a1e',
    line: '#ffe3a3',
    green: '#9aad74',
  },
  chili: {
    from: '#3a0f0b',
    mid: '#200907',
    to: '#0d0605',
    glow: '#e4572e',
    accent: '#f5a524',
    line: '#ffc9a8',
    green: '#88a068',
  },
  cocoa: {
    from: '#2a1a12',
    mid: '#180f0a',
    to: '#0b0806',
    glow: '#c98a4b',
    accent: '#8a5a2b',
    line: '#e8c9a3',
    green: '#879a6b',
  },
  sage: {
    from: '#16231a',
    mid: '#0e1710',
    to: '#080c09',
    glow: '#9baf86',
    accent: '#6f8a5e',
    line: '#dbe6c9',
    green: '#a9c47a',
  },
  cream: {
    from: '#2a231a',
    mid: '#19140f',
    to: '#0c0907',
    glow: '#e8c98f',
    accent: '#c49a5a',
    line: '#fff1d6',
    green: '#93a878',
  },
}

function Defs({ id, p }) {
  return (
    <defs>
      <radialGradient id={`${id}-plate`} cx="50%" cy="38%" r="70%">
        <stop offset="0%" stopColor={p.line} stopOpacity=".22" />
        <stop offset="60%" stopColor={p.accent} stopOpacity=".1" />
        <stop offset="100%" stopColor="#000" stopOpacity=".18" />
      </radialGradient>
      <linearGradient id={`${id}-bun`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#f0bd72" />
        <stop offset="55%" stopColor="#c97d38" />
        <stop offset="100%" stopColor="#7c3f19" />
      </linearGradient>
      <linearGradient id={`${id}-meat`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#7a3a20" />
        <stop offset="55%" stopColor="#4a2114" />
        <stop offset="100%" stopColor="#2a1009" />
      </linearGradient>
      <linearGradient id={`${id}-cheese`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#ffd166" />
        <stop offset="100%" stopColor="#e08a1e" />
      </linearGradient>
      <linearGradient id={`${id}-green`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#a9c47a" />
        <stop offset="100%" stopColor="#5f7a43" />
      </linearGradient>
      <linearGradient id={`${id}-corn`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#ffe08a" />
        <stop offset="100%" stopColor="#d89b2b" />
      </linearGradient>
      <linearGradient id={`${id}-glass`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#ffffff" stopOpacity=".18" />
        <stop offset="100%" stopColor="#ffffff" stopOpacity=".04" />
      </linearGradient>
      <linearGradient id={`${id}-pink`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#e4572e" />
        <stop offset="100%" stopColor="#7a1e2a" />
      </linearGradient>
      <linearGradient id={`${id}-coffee`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#8a5a36" />
        <stop offset="100%" stopColor="#2a160d" />
      </linearGradient>
      <linearGradient id={`${id}-choc`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#5a3421" />
        <stop offset="100%" stopColor="#24110a" />
      </linearGradient>
      <linearGradient id={`${id}-cream`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#fff4dc" />
        <stop offset="100%" stopColor="#d9b77f" />
      </linearGradient>
    </defs>
  )
}

function Plate({ id, p }) {
  return (
    <g>
      <ellipse cx="200" cy="224" rx="122" ry="20" fill="#000" opacity=".35" />
      <ellipse
        cx="200"
        cy="194"
        rx="146"
        ry="78"
        fill={`url(#${id}-plate)`}
        stroke={p.line}
        strokeOpacity=".18"
      />
      <ellipse
        cx="200"
        cy="190"
        rx="118"
        ry="60"
        fill="none"
        stroke={p.line}
        strokeOpacity=".1"
      />
    </g>
  )
}

function Garnish({ p }) {
  return (
    <g opacity=".8">
      <circle cx="86" cy="214" r="3" fill={p.accent} />
      <circle cx="104" cy="232" r="2" fill={p.line} opacity=".5" />
      <circle cx="310" cy="220" r="2.5" fill={p.accent} />
      <path
        d="M300 236c8-6 16-6 24 0"
        stroke={p.line}
        strokeOpacity=".25"
        strokeWidth="2"
        fill="none"
      />
      <path
        d="M76 196c10-4 18-4 26 2"
        stroke={p.line}
        strokeOpacity=".18"
        strokeWidth="2"
        fill="none"
      />
    </g>
  )
}

function Burger({ id, p }) {
  const seeds = [
    [168, 120],
    [190, 110],
    [214, 114],
    [236, 124],
    [156, 136],
    [204, 132],
    [228, 140],
  ]

  return (
    <g>
      <Plate id={id} p={p} />
      <ellipse cx="200" cy="216" rx="90" ry="13" fill="#000" opacity=".35" />
      <path
        d="M126 198c0 13 14 22 36 22h76c22 0 36-9 36-22v-8H126v8Z"
        fill={`url(#${id}-bun)`}
      />
      <rect x="128" y="172" width="144" height="22" rx="11" fill={`url(#${id}-meat)`} />
      <path
        d="M136 179h128M136 187h128"
        stroke="#1d0a05"
        strokeOpacity=".55"
        strokeWidth="2"
      />
      <path
        d="M132 170h136l-11 15-10-6-12 10-12-9-12 9-12-9-12 9-10-7-10 4-9-9Z"
        fill={`url(#${id}-cheese)`}
      />
      <path
        d="M126 166c9-7 20-3 28-7s18-2 26 2 18-4 28 0 18 0 28 2 15 2 21 6c-8 8-21 6-31 8s-19-2-29 2-19-2-29 0-19 4-29-2-15-2-21-7Z"
        fill={`url(#${id}-green)`}
      />
      <rect x="142" y="156" width="116" height="9" rx="4.5" fill="#c94b35" />
      <path
        d="M124 154c0-35 34-57 76-57s76 22 76 57c-10 8-24 10-38 8-12-2-24 4-38 4s-26-6-38-4-28 0-38-8Z"
        fill={`url(#${id}-bun)`}
      />
      <path
        d="M140 146c10-22 32-34 60-34s50 12 60 34"
        stroke={p.line}
        strokeOpacity=".18"
        strokeWidth="2"
        fill="none"
      />
      {seeds.map(([x, y]) => (
        <ellipse
          key={`${x}-${y}`}
          cx={x}
          cy={y}
          rx="3"
          ry="1.6"
          fill={p.line}
          opacity=".75"
          transform={`rotate(-18 ${x} ${y})`}
        />
      ))}
      <path d="M200 96V76" stroke={p.line} strokeWidth="2" opacity=".45" />
      <circle cx="200" cy="72" r="4" fill={p.accent} />
      <Garnish p={p} />
    </g>
  )
}

function Steak({ id, p }) {
  return (
    <g>
      <Plate id={id} p={p} />
      <ellipse cx="200" cy="212" rx="92" ry="14" fill="#000" opacity=".35" />
      <path
        d="M126 176c4-24 30-40 68-40 42 0 72 16 76 38 4 24-22 38-66 38-46 0-82-12-78-36Z"
        fill={`url(#${id}-meat)`}
      />
      <path
        d="M148 154c16-10 38-14 58-10M140 168c18-8 42-12 64-8M146 184c18-6 40-8 58-4"
        stroke="#1d0a05"
        strokeOpacity=".5"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M166 138c8-6 20-6 28 0"
        stroke={p.line}
        strokeOpacity=".25"
        strokeWidth="2"
        fill="none"
      />
      <rect
        x="214"
        y="136"
        width="24"
        height="14"
        rx="4"
        fill={`url(#${id}-cream)`}
        transform="rotate(-8 226 143)"
      />
      <path
        d="M220 148c2 6 6 8 10 4"
        stroke="#f5a524"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
      />
      <path d="M270 196l22-22" stroke={p.green} strokeWidth="3" strokeLinecap="round" />
      <path
        d="M278 186c8-2 14 0 18 6-8 2-14 0-18-6ZM282 180c6-6 12-8 18-6-4 8-10 10-18 6Z"
        fill={p.green}
      />
      <path d="M118 190a20 20 0 0 1 34 14" fill="#e8c25a" opacity=".9" />
      <path
        d="M122 194a16 16 0 0 1 26 10"
        fill="none"
        stroke="#a87a20"
        strokeWidth="2"
      />
      <Garnish p={p} />
    </g>
  )
}

function Pasta({ id, p }) {
  const tubes = [
    [170, 150, -18],
    [196, 144, 8],
    [222, 150, 22],
    [186, 160, -8],
    [214, 162, 12],
    [160, 162, 18],
    [240, 160, -14],
  ]

  return (
    <g>
      <Plate id={id} p={p} />
      <ellipse cx="200" cy="212" rx="92" ry="14" fill="#000" opacity=".3" />
      <path
        d="M112 166c0 38 40 62 88 62s88-24 88-62Z"
        fill="#211b15"
        stroke={p.line}
        strokeOpacity=".18"
      />
      <ellipse
        cx="200"
        cy="166"
        rx="88"
        ry="25"
        fill="#2b231b"
        stroke={p.line}
        strokeOpacity=".2"
      />
      <ellipse cx="200" cy="164" rx="72" ry="18" fill="#d9a75b" opacity=".9" />
      {tubes.map(([x, y, r], index) => (
        <g key={index} transform={`rotate(${r} ${x} ${y})`}>
          <rect x={x - 18} y={y - 7} width="36" height="14" rx="7" fill="#e8c48a" />
          <rect
            x={x - 12}
            y={y - 4}
            width="24"
            height="8"
            rx="4"
            fill="#c99a58"
            opacity=".55"
          />
        </g>
      ))}
      <path d="M158 142c10-8 20-6 28 2-10 8-20 6-28-2Z" fill={`url(#${id}-green)`} />
      <path d="M230 146c10-8 20-6 28 2-10 8-20 6-28-2Z" fill={`url(#${id}-green)`} />
      <path
        d="M196 132c8-4 16-2 22 4"
        stroke={p.line}
        strokeOpacity=".5"
        strokeWidth="2"
        fill="none"
      />
      <path d="M184 136l10 4-6 8Z" fill="#f4ede1" opacity=".8" />
      <path d="M220 138l8 6-10 4Z" fill="#f4ede1" opacity=".7" />
      <Garnish p={p} />
    </g>
  )
}

function TacoShell({ id, x, rotate }) {
  return (
    <g transform={`translate(${x} 116) rotate(${rotate})`}>
      <path
        d="M0 86c0-44 26-72 58-72s58 28 58 72Z"
        fill={`url(#${id}-corn)`}
        stroke="#8a5a2b"
        strokeOpacity=".35"
        strokeWidth="2"
      />
      <path
        d="M10 82c0-34 20-56 48-56s48 22 48 56"
        fill="none"
        stroke="#8a5a2b"
        strokeOpacity=".25"
        strokeWidth="2"
      />
      <path
        d="M12 70c10-12 24-10 34-16s22 2 30-4 18 0 26 4 14 0 20 6"
        stroke={`url(#${id}-green)`}
        strokeWidth="7"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M18 62c8-8 18-6 26-10"
        stroke="#c94b35"
        strokeWidth="4"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="42" cy="48" r="3" fill="#f4ede1" opacity=".85" />
      <circle cx="66" cy="40" r="2.5" fill="#f4ede1" opacity=".7" />
      <circle cx="82" cy="52" r="3" fill="#f5a524" opacity=".8" />
    </g>
  )
}

function Tacos({ id, p }) {
  return (
    <g>
      <Plate id={id} p={p} />
      <ellipse cx="200" cy="214" rx="100" ry="14" fill="#000" opacity=".3" />
      <TacoShell id={id} x={72} rotate={-8} />
      <TacoShell id={id} x={146} rotate={0} />
      <TacoShell id={id} x={220} rotate={8} />
      <path d="M312 174a24 24 0 0 1 36 18" fill="#e8c25a" />
      <path
        d="M318 180a18 18 0 0 1 26 14"
        fill="none"
        stroke="#a87a20"
        strokeWidth="2"
      />
      <path d="M96 206c14-8 30-6 42 4" stroke="#c94b35" strokeWidth="3" fill="none" />
      <Garnish p={p} />
    </g>
  )
}

function Fries({ id, p }) {
  const sticks = [
    [158, 92, -12],
    [176, 78, -4],
    [196, 84, 6],
    [214, 74, 14],
    [232, 88, 22],
    [246, 104, 30],
    [168, 108, 10],
  ]

  return (
    <g>
      <Plate id={id} p={p} />
      <ellipse cx="200" cy="218" rx="86" ry="12" fill="#000" opacity=".3" />
      <path d="M150 150l16 72h68l16-72Z" fill="#b83a2a" />
      <path d="M150 150h100l-6 16H156Z" fill="#d94f38" />
      <path d="M166 166h68l-6 10h-56Z" fill="#f4ede1" opacity=".16" />
      {sticks.map(([x, y, r], index) => (
        <g key={index} transform={`rotate(${r} ${x} ${y})`}>
          <rect
            x={x - 6}
            y={y - 34}
            width="12"
            height="54"
            rx="5"
            fill={`url(#${id}-corn)`}
          />
          <rect
            x={x - 2}
            y={y - 30}
            width="4"
            height="44"
            rx="2"
            fill="#fff3c4"
            opacity=".4"
          />
        </g>
      ))}
      <ellipse
        cx="292"
        cy="196"
        rx="24"
        ry="12"
        fill="#2a231b"
        stroke={p.line}
        strokeOpacity=".2"
      />
      <ellipse cx="292" cy="193" rx="18" ry="8" fill="#f4ede1" opacity=".85" />
      <path
        d="M282 192c4-4 12-4 16 0"
        stroke="#d9b77f"
        strokeWidth="2"
        fill="none"
      />
      <path d="M150 220h100" stroke={p.line} strokeOpacity=".12" />
      <Garnish p={p} />
    </g>
  )
}

function Corn({ id, p }) {
  return (
    <g>
      <Plate id={id} p={p} />
      <g transform="rotate(-18 170 160)">
        <ellipse cx="170" cy="160" rx="34" ry="72" fill={`url(#${id}-corn)`} />
        {Array.from({ length: 7 }).map((_, row) =>
          Array.from({ length: 4 }).map((_, col) => (
            <circle
              key={`${row}-${col}`}
              cx={148 + col * 14 + (row % 2) * 7}
              cy={108 + row * 16}
              r="3.2"
              fill="#b87a1e"
              opacity=".45"
            />
          )),
        )}
        <path
          d="M140 92c-18 8-26 24-24 40 14-6 24-18 28-34"
          fill={p.green}
          opacity=".9"
        />
        <path
          d="M198 92c18 8 26 24 24 40-14-6-24-18-28-34"
          fill={p.green}
          opacity=".9"
        />
      </g>
      <g transform="rotate(14 250 170)">
        <ellipse cx="250" cy="170" rx="30" ry="62" fill={`url(#${id}-corn)`} />
        {Array.from({ length: 6 }).map((_, row) =>
          Array.from({ length: 4 }).map((_, col) => (
            <circle
              key={`${row}-${col}`}
              cx={232 + col * 12 + (row % 2) * 6}
              cy={124 + row * 15}
              r="2.8"
              fill="#b87a1e"
              opacity=".4"
            />
          )),
        )}
        <path
          d="M222 118c-14 6-20 18-18 30 10-4 18-14 22-26"
          fill={p.green}
          opacity=".85"
        />
      </g>
      <path
        d="M112 210c20-8 42-6 58 4"
        stroke="#c94b35"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="300" cy="210" r="4" fill="#f5a524" opacity=".8" />
      <circle cx="314" cy="202" r="2.5" fill="#e4572e" opacity=".8" />
      <Garnish p={p} />
    </g>
  )
}

function Wing({ id, p, x, y, rotate }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate})`}>
      <path
        d="M0 0c18-10 38-6 48 10 10 16 6 34-10 42-18 8-36 0-42-16-4-12 0-24 4-36Z"
        fill={`url(#${id}-meat)`}
      />
      <path
        d="M8 10c10-6 22-2 28 8 6 10 2 20-8 24"
        fill="none"
        stroke="#f5a524"
        strokeOpacity=".45"
        strokeWidth="3"
      />
      <path
        d="M42 12c8 4 12 12 10 20"
        stroke={p.line}
        strokeOpacity=".3"
        strokeWidth="2"
        fill="none"
      />
    </g>
  )
}

function Wings({ id, p }) {
  return (
    <g>
      <Plate id={id} p={p} />
      <ellipse cx="200" cy="214" rx="96" ry="14" fill="#000" opacity=".3" />
      <Wing id={id} p={p} x={124} y={144} rotate={-15} />
      <Wing id={id} p={p} x={194} y={132} rotate={8} />
      <Wing id={id} p={p} x={248} y={160} rotate={24} />
      <ellipse
        cx="300"
        cy="196"
        rx="22"
        ry="11"
        fill="#2a231b"
        stroke={p.line}
        strokeOpacity=".2"
      />
      <ellipse cx="300" cy="193" rx="16" ry="7" fill="#f4ede1" opacity=".8" />
      <path
        d="M292 192c3-3 9-3 12 0"
        stroke="#d9b77f"
        strokeWidth="2"
        fill="none"
      />
      <path
        d="M110 202c14-6 28-4 38 4"
        stroke="#c94b35"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
      />
      <Garnish p={p} />
    </g>
  )
}

function Salad({ id, p }) {
  return (
    <g>
      <Plate id={id} p={p} />
      <ellipse cx="200" cy="212" rx="92" ry="14" fill="#000" opacity=".3" />
      <path
        d="M112 166c0 38 40 62 88 62s88-24 88-62Z"
        fill="#1f2318"
        stroke={p.line}
        strokeOpacity=".18"
      />
      <ellipse
        cx="200"
        cy="166"
        rx="88"
        ry="25"
        fill="#293020"
        stroke={p.line}
        strokeOpacity=".2"
      />
      <path
        d="M136 162c-10-22 6-42 28-38 10 2 16 10 16 20 10-16 34-18 44-2 8 12 2 26-10 32-14 8-30 2-38-8-6 10-22 14-32 6-4-4-6-6-8-10Z"
        fill={`url(#${id}-green)`}
      />
      <path
        d="M210 158c6-16 24-22 38-12 12 8 12 24 2 32-12 10-30 6-38-4-4-6-4-10-2-16Z"
        fill={p.green}
        opacity=".8"
      />
      <path d="M168 148c8 8 8 18 0 26-8-8-8-18 0-26Z" fill="#cfe08a" opacity=".8" />
      <path d="M238 150c6 6 6 14 0 20-6-6-6-14 0-20Z" fill="#cfe08a" opacity=".7" />
      <circle cx="196" cy="180" r="7" fill="#e4572e" opacity=".8" />
      <circle cx="196" cy="180" r="3" fill="#f4ede1" opacity=".6" />
      <circle cx="252" cy="176" r="5" fill="#e4572e" opacity=".7" />
      <circle cx="160" cy="184" r="2" fill="#f4ede1" opacity=".6" />
      <circle cx="218" cy="190" r="2" fill="#f4ede1" opacity=".5" />
      <circle cx="276" cy="184" r="2" fill="#f4ede1" opacity=".5" />
      <Garnish p={p} />
    </g>
  )
}

function Drink({ id, p }) {
  return (
    <g>
      <ellipse cx="200" cy="246" rx="70" ry="14" fill="#000" opacity=".35" />
      <ellipse cx="200" cy="242" rx="64" ry="11" fill={p.accent} opacity=".25" />
      <rect
        x="158"
        y="86"
        width="84"
        height="150"
        rx="14"
        fill={`url(#${id}-glass)`}
        stroke={p.line}
        strokeOpacity=".25"
      />
      <path
        d="M164 138h72v92c0 6-5 10-11 10h-50c-6 0-11-4-11-10v-92Z"
        fill={`url(#${id}-pink)`}
        opacity=".9"
      />
      <rect x="172" y="150" width="22" height="22" rx="5" fill="#fff" opacity=".18" transform="rotate(-12 183 161)" />
      <rect x="204" y="176" width="20" height="20" rx="5" fill="#fff" opacity=".14" transform="rotate(10 214 186)" />
      <path
        d="M242 70l-34 106"
        stroke={p.line}
        strokeWidth="5"
        strokeLinecap="round"
        opacity=".85"
      />
      <path
        d="M172 120c8-10 20-8 26 0-8 8-18 10-26 0Z"
        fill={p.green}
      />
      <path
        d="M198 112c8-8 18-6 24 2-8 8-18 8-24-2Z"
        fill={p.green}
        opacity=".8"
      />
      <circle cx="156" cy="106" r="16" fill="#e8c25a" opacity=".9" />
      <circle cx="156" cy="106" r="12" fill="none" stroke="#a87a20" strokeWidth="2" />
      <path d="M156 94v24M144 106h24" stroke="#a87a20" strokeWidth="1.5" opacity=".7" />
      <Garnish p={p} />
    </g>
  )
}

function Coffee({ id, p }) {
  return (
    <g>
      <ellipse cx="200" cy="246" rx="70" ry="14" fill="#000" opacity=".35" />
      <ellipse cx="200" cy="242" rx="64" ry="11" fill={p.accent} opacity=".25" />
      <rect
        x="160"
        y="96"
        width="80"
        height="140"
        rx="12"
        fill={`url(#${id}-glass)`}
        stroke={p.line}
        strokeOpacity=".25"
      />
      <path
        d="M166 132h68v94c0 6-4 10-10 10h-48c-6 0-10-4-10-10v-94Z"
        fill={`url(#${id}-coffee)`}
      />
      <path
        d="M166 132c14-10 28 8 42-2s18 6 26-4v20c-10 10-18-2-28 6s-26-4-40 4v-24Z"
        fill={`url(#${id}-cream)`}
        opacity=".55"
      />
      <rect x="176" y="156" width="20" height="20" rx="5" fill="#fff" opacity=".12" transform="rotate(-10 186 166)" />
      <rect x="204" y="178" width="18" height="18" rx="5" fill="#fff" opacity=".1" transform="rotate(12 213 187)" />
      <path
        d="M246 82l-30 100"
        stroke={p.line}
        strokeWidth="5"
        strokeLinecap="round"
        opacity=".8"
      />
      <ellipse cx="150" cy="214" rx="9" ry="5" fill="#6b3a1f" transform="rotate(-18 150 214)" />
      <ellipse cx="164" cy="224" rx="8" ry="4.5" fill="#6b3a1f" opacity=".8" transform="rotate(12 164 224)" />
      <path d="M146 210c4-2 8-2 10 0" stroke="#2a160d" strokeWidth="1.5" />
      <Garnish p={p} />
    </g>
  )
}

function Cake({ id, p }) {
  return (
    <g>
      <Plate id={id} p={p} />
      <ellipse cx="200" cy="214" rx="84" ry="12" fill="#000" opacity=".3" />
      <path
        d="M144 204l46-78 58 78c-14 10-32 14-52 14s-38-4-52-14Z"
        fill={`url(#${id}-cream)`}
      />
      <path
        d="M144 204l46-78 58 78c-14 10-32 14-52 14s-38-4-52-14Z"
        fill="none"
        stroke={p.line}
        strokeOpacity=".18"
      />
      <path
        d="M190 126l-34 58c10 4 22 6 36 4l30-50Z"
        fill="#f7e6c4"
        opacity=".45"
      />
      <path
        d="M190 126l18 22 16-24c-10-4-24-3-34 2Z"
        fill="#6b3a1f"
        opacity=".85"
      />
      <path
        d="M154 186c18 8 40 10 62 4"
        stroke="#c49a5a"
        strokeWidth="4"
        opacity=".55"
      />
      <path
        d="M168 166c16 6 34 6 50 0"
        stroke="#c49a5a"
        strokeWidth="3"
        opacity=".4"
      />
      <path
        d="M246 206c10-6 20-4 26 4"
        stroke="#f5a524"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="252" cy="196" r="3" fill="#f5a524" opacity=".8" />
      <circle cx="266" cy="204" r="2" fill={p.line} opacity=".5" />
      <Garnish p={p} />
    </g>
  )
}

function Tart({ id, p }) {
  return (
    <g>
      <Plate id={id} p={p} />
      <ellipse cx="200" cy="212" rx="88" ry="14" fill="#000" opacity=".3" />
      <ellipse cx="200" cy="180" rx="82" ry="38" fill="#c99a58" />
      <ellipse cx="200" cy="174" rx="74" ry="32" fill={`url(#${id}-choc)`} />
      <ellipse
        cx="200"
        cy="172"
        rx="58"
        ry="23"
        fill="none"
        stroke={p.line}
        strokeOpacity=".16"
      />
      <path
        d="M174 166c6-6 16-8 24-4"
        stroke="#fff1d6"
        strokeWidth="2"
        strokeLinecap="round"
        opacity=".55"
      />
      <circle cx="232" cy="166" r="2" fill="#fff1d6" opacity=".7" />
      <circle cx="218" cy="182" r="1.6" fill="#fff1d6" opacity=".6" />
      <circle cx="180" cy="184" r="1.6" fill="#fff1d6" opacity=".5" />
      <circle cx="242" cy="186" r="8" fill="#8f2d3a" opacity=".9" />
      <circle cx="238" cy="181" r="2" fill="#f4ede1" opacity=".35" />
      <path
        d="M156 196c12-8 26-8 38 0"
        stroke={p.green}
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />
      <Garnish p={p} />
    </g>
  )
}

function DoubleBurger({ id, p }) {
  const seeds = [
    [166, 112],
    [190, 102],
    [216, 106],
    [238, 116],
    [154, 130],
    [204, 126],
    [230, 134],
  ]

  return (
    <g>
      <Plate id={id} p={p} />
      <ellipse cx="200" cy="218" rx="92" ry="13" fill="#000" opacity=".34" />
      <path
        d="M124 198c0 13 14 22 38 22h76c24 0 38-9 38-22v-8H124v8Z"
        fill={`url(#${id}-bun)`}
      />
      <rect
        x="128"
        y="180"
        width="144"
        height="18"
        rx="9"
        fill={`url(#${id}-meat)`}
      />
      <path
        d="M134 186h132M134 192h132"
        stroke="#1d0a05"
        strokeOpacity=".5"
        strokeWidth="2"
      />
      <path
        d="M132 178h136l-12 14-10-6-12 10-12-9-12 9-12-9-12 9-10-7-10 4-8-8Z"
        fill={`url(#${id}-cheese)`}
      />
      <rect
        x="128"
        y="154"
        width="144"
        height="18"
        rx="9"
        fill={`url(#${id}-meat)`}
      />
      <path
        d="M136 160h128M136 166h128"
        stroke="#1d0a05"
        strokeOpacity=".45"
        strokeWidth="2"
      />
      <path
        d="M126 150c10-8 22-5 30-9s20-2 28 2 20-5 30-1 20 0 28 3 18 2 24 6c-9 8-22 7-33 8s-20-2-30 2-20-3-30 0-20 4-30-2-19-2-27-9Z"
        fill={`url(#${id}-green)`}
      />
      <path
        d="M136 152c14-9 30 7 44-2s28 9 42-1 28 6 42 0"
        stroke={p.line}
        strokeOpacity=".4"
        strokeWidth="3"
        fill="none"
      />
      {[150, 178, 240, 264].map((x) => (
        <circle key={x} cx={x} cy="174" r="4" fill="#b6c465" opacity=".8" />
      ))}
      <path
        d="M122 152c0-36 34-58 78-58s78 22 78 58c-10 8-24 10-38 8-12-2-26 4-40 4s-28-6-40-4-28 0-38-8Z"
        fill={`url(#${id}-bun)`}
      />
      <path
        d="M140 144c10-22 32-34 60-34s50 12 60 34"
        stroke={p.line}
        strokeOpacity=".18"
        strokeWidth="2"
        fill="none"
      />
      {seeds.map(([x, y]) => (
        <ellipse
          key={`${x}-${y}`}
          cx={x}
          cy={y}
          rx="3"
          ry="1.6"
          fill={p.line}
          opacity=".75"
          transform={`rotate(-18 ${x} ${y})`}
        />
      ))}
      <Garnish p={p} />
    </g>
  )
}

function SmashBurger({ id, p }) {
  const seeds = [
    [170, 114],
    [194, 104],
    [218, 110],
    [238, 120],
    [158, 132],
    [206, 128],
  ]

  return (
    <g>
      <Plate id={id} p={p} />
      <ellipse cx="200" cy="218" rx="88" ry="12" fill="#000" opacity=".32" />
      <path
        d="M128 198c0 12 14 20 36 20h72c22 0 36-8 36-20v-8H128v8Z"
        fill={`url(#${id}-bun)`}
      />
      <rect
        x="132"
        y="174"
        width="136"
        height="20"
        rx="10"
        fill={`url(#${id}-meat)`}
      />
      <path
        d="M138 180h124M138 188h124"
        stroke="#1d0a05"
        strokeOpacity=".5"
        strokeWidth="2"
      />
      <path
        d="M136 172h128l-12 12-10-6-12 10-12-9-12 9-12-9-12 9-10-7-10 4-8-8Z"
        fill="#e8b23c"
        opacity=".95"
      />
      {[154, 190, 226, 258].map((x, index) => (
        <ellipse
          key={x}
          cx={x}
          cy={160 + (index % 2) * 4}
          rx="15"
          ry="5"
          fill="none"
          stroke="#e8c98f"
          strokeOpacity=".65"
          strokeWidth="2"
        />
      ))}
      <path
        d="M148 166c12-6 22 4 34-2s22 6 34 0 22 4 34-2"
        stroke="#e4572e"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M126 154c0-36 34-58 74-58s74 22 74 58c-10 8-24 10-38 8-12-2-24 4-38 4s-26-6-38-4-26 0-34-8Z"
        fill={`url(#${id}-bun)`}
      />
      <path
        d="M144 146c10-22 30-34 56-34s46 12 56 34"
        stroke={p.line}
        strokeOpacity=".18"
        strokeWidth="2"
        fill="none"
      />
      {seeds.map(([x, y]) => (
        <ellipse
          key={`${x}-${y}`}
          cx={x}
          cy={y}
          rx="3"
          ry="1.6"
          fill={p.line}
          opacity=".75"
          transform={`rotate(-18 ${x} ${y})`}
        />
      ))}
      <Garnish p={p} />
    </g>
  )
}

function ChickenBurger({ id, p }) {
  return (
    <g>
      <Plate id={id} p={p} />
      <ellipse cx="200" cy="218" rx="90" ry="12" fill="#000" opacity=".32" />
      <path
        d="M126 198c0 13 14 22 38 22h72c24 0 38-9 38-22v-8H126v8Z"
        fill={`url(#${id}-bun)`}
      />
      <path
        d="M134 172c8-10 22-14 38-12 20 2 34 10 52 4 18-6 32 0 42 12-10 12-26 16-46 12-18-4-32 4-52 2-18-2-30-8-34-18Z"
        fill="#d8a35c"
        stroke="#8a5a2b"
        strokeOpacity=".35"
        strokeWidth="2"
      />
      <path
        d="M150 164l18 20M178 158l20 24M208 158l20 22M238 164l16 16"
        stroke="#6b3a1f"
        strokeOpacity=".55"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M142 156c14-10 28 2 42-4s28 8 42 0 28 4 36 0"
        stroke="#c94b35"
        strokeWidth="5"
        strokeLinecap="round"
        fill="none"
      />
      {Array.from({ length: 7 }).map((_, index) => (
        <path
          key={index}
          d={`M${146 + index * 18} 148l10-6`}
          stroke={p.green}
          strokeWidth="3"
          strokeLinecap="round"
        />
      ))}
      <path
        d="M196 140c10-10 22-8 28 2-10 8-22 8-28-2Z"
        fill={p.green}
        opacity=".9"
      />
      <path
        d="M124 152c0-36 34-58 76-58s76 22 76 58c-10 8-24 10-38 8-12-2-26 4-38 4s-28-6-38-4-28 0-38-8Z"
        fill={`url(#${id}-bun)`}
      />
      {[
        [168, 112],
        [192, 102],
        [216, 108],
        [238, 120],
        [156, 132],
        [206, 128],
      ].map(([x, y]) => (
        <ellipse
          key={`${x}-${y}`}
          cx={x}
          cy={y}
          rx="3"
          ry="1.6"
          fill={p.line}
          opacity=".7"
          transform={`rotate(-18 ${x} ${y})`}
        />
      ))}
      <Garnish p={p} />
    </g>
  )
}

function Brisket({ id, p }) {
  return (
    <g>
      <Plate id={id} p={p} />
      <rect
        x="104"
        y="156"
        width="192"
        height="54"
        rx="12"
        fill="#2a1a12"
        stroke={p.line}
        strokeOpacity=".16"
      />
      {Array.from({ length: 3 }).map((_, index) => (
        <g key={index} transform={`translate(${130 + index * 44} 136)`}>
          <path
            d="M0 70c0-28 12-44 30-44s30 16 30 44c-10 10-22 14-30 14S10 80 0 70Z"
            fill={`url(#${id}-meat)`}
          />
          <path
            d="M8 50c8-10 18-12 26-6M10 66c10-8 22-8 32 0"
            stroke="#1d0a05"
            strokeOpacity=".55"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            d="M14 42c6-4 14-4 20 0"
            stroke={p.line}
            strokeOpacity=".2"
            strokeWidth="2"
            fill="none"
          />
        </g>
      ))}
      <path
        d="M126 168c20-8 36 8 56 0s34 8 54 0 34 6 46-2"
        stroke="#e4572e"
        strokeWidth="4"
        strokeLinecap="round"
        fill="none"
        opacity=".85"
      />
      <rect
        x="286"
        y="150"
        width="42"
        height="42"
        rx="8"
        fill={`url(#${id}-corn)`}
        transform="rotate(8 307 171)"
      />
      <path
        d="M292 164h30M292 176h30"
        stroke="#8a5a2b"
        strokeOpacity=".3"
        strokeWidth="2"
      />
      {[116, 128, 140, 268].map((x, index) => (
        <circle
          key={x}
          cx={x}
          cy={198 + (index % 2) * 6}
          r="3"
          fill="#b6c465"
          opacity=".8"
        />
      ))}
      <Garnish p={p} />
    </g>
  )
}

function Broccolini({ id, p }) {
  return (
    <g>
      <Plate id={id} p={p} />
      <ellipse cx="200" cy="214" rx="92" ry="12" fill="#000" opacity=".3" />
      {Array.from({ length: 4 }).map((_, index) => {
        const x = 134 + index * 44
        return (
          <g
            key={index}
            transform={`rotate(${index % 2 === 0 ? -8 : 8} ${x} 180)`}
          >
            <path
              d={`M${x} 212V142`}
              stroke={p.green}
              strokeWidth="9"
              strokeLinecap="round"
            />
            <circle cx={x} cy="138" r="16" fill={`url(#${id}-green)`} />
            <circle cx={x - 12} cy="148" r="11" fill={p.green} opacity=".9" />
            <circle cx={x + 12} cy="148" r="11" fill={p.green} opacity=".8" />
            <path
              d={`M${x - 5} 168h10M${x - 4} 190h8`}
              stroke="#2a160d"
              strokeOpacity=".5"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </g>
        )
      })}
      <path
        d="M112 202c14-8 26-6 38 4"
        stroke="#c94b35"
        strokeWidth="4"
        strokeLinecap="round"
        fill="none"
      />
      {[
        [152, 202],
        [222, 208],
        [268, 198],
        [286, 210],
      ].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="3" fill="#e4572e" opacity=".8" />
      ))}
      <path d="M296 180a22 22 0 0 1 30 18" fill="#e8c25a" opacity=".9" />
      <Garnish p={p} />
    </g>
  )
}

function Spritz({ id, p }) {
  return (
    <g>
      <ellipse cx="200" cy="246" rx="68" ry="13" fill="#000" opacity=".35" />
      <path
        d="M156 90h88l-10 144c-1 8-7 12-15 12h-38c-8 0-14-4-15-12L156 90Z"
        fill={`url(#${id}-glass)`}
        stroke={p.line}
        strokeOpacity=".28"
      />
      <path
        d="M162 132h76l-8 98c-1 6-5 10-11 10h-38c-6 0-10-4-11-10l-8-98Z"
        fill={`url(#${id}-pink)`}
        opacity=".95"
      />
      {[
        [182, 156, 4],
        [214, 170, 3],
        [196, 196, 5],
        [226, 214, 3],
        [174, 220, 3.5],
      ].map(([x, y, r]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r={r} fill="#fff" opacity=".35" />
      ))}
      {[
        [180, 148],
        [206, 158],
        [230, 184],
        [190, 206],
        [218, 224],
      ].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="4" fill="#b21f3c" opacity=".85" />
      ))}
      <path
        d="M174 122c8-10 20-8 26 0-8 8-18 10-26 0Z"
        fill={p.green}
      />
      <path
        d="M204 116c8-8 18-6 24 2-8 8-18 8-24-2Z"
        fill={p.green}
        opacity=".85"
      />
      <circle cx="158" cy="104" r="16" fill="#e8c25a" opacity=".9" />
      <circle cx="158" cy="104" r="12" fill="none" stroke="#a87a20" strokeWidth="2" />
      <path d="M158 92v24M146 104h24" stroke="#a87a20" strokeWidth="1.5" opacity=".7" />
      <path
        d="M246 68l-36 110"
        stroke={p.line}
        strokeWidth="5"
        strokeLinecap="round"
        opacity=".85"
      />
      <Garnish p={p} />
    </g>
  )
}

function ColdBrew({ id, p }) {
  return (
    <g>
      <ellipse cx="200" cy="246" rx="68" ry="13" fill="#000" opacity=".35" />
      <path
        d="M158 88h84l-10 146c-1 8-7 12-15 12h-34c-8 0-14-4-15-12L158 88Z"
        fill={`url(#${id}-glass)`}
        stroke={p.line}
        strokeOpacity=".28"
      />
      <path
        d="M164 126h72l-8 104c-1 6-5 10-11 10h-34c-6 0-10-4-11-10l-8-104Z"
        fill={`url(#${id}-coffee)`}
      />
      <path
        d="M164 126c14-10 28 8 42-2s18 6 30-4v20c-10 10-18-2-28 6s-26-4-44 4v-24Z"
        fill={`url(#${id}-cream)`}
        opacity=".6"
      />
      {[
        [180, 152, -10],
        [214, 168, 12],
        [186, 194, 8],
        [220, 208, -8],
      ].map(([x, y, rotate]) => (
        <rect
          key={`${x}-${y}`}
          x={x - 10}
          y={y - 10}
          width="20"
          height="20"
          rx="5"
          fill="#fff"
          opacity=".12"
          transform={`rotate(${rotate} ${x} ${y})`}
        />
      ))}
      <path
        d="M176 182c14-12 30 10 44-2"
        stroke="#e8c25a"
        strokeWidth="4"
        strokeLinecap="round"
        fill="none"
        opacity=".75"
      />
      {[152, 166, 238, 250].map((x, index) => (
        <circle
          key={x}
          cx={x}
          cy={216 + (index % 2) * 8}
          r="2.5"
          fill={p.line}
          opacity=".6"
        />
      ))}
      <path
        d="M246 76l-30 106"
        stroke={p.line}
        strokeWidth="5"
        strokeLinecap="round"
        opacity=".8"
      />
      <Garnish p={p} />
    </g>
  )
}

function Cheesecake({ id, p }) {
  return (
    <g>
      <Plate id={id} p={p} />
      <ellipse cx="200" cy="214" rx="88" ry="12" fill="#000" opacity=".3" />
      <path
        d="M130 198l70-74 76 66-74 20-72-12Z"
        fill={`url(#${id}-cream)`}
      />
      <path d="M200 124l76 66-24 7-66-59Z" fill="#a45f2a" opacity=".8" />
      <path
        d="M130 198l72 20 74-20-8 12-66 14-66-14-6-12Z"
        fill="#8a5a2b"
      />
      <path
        d="M150 184c24 10 54 12 80 3"
        stroke="#c49a5a"
        strokeWidth="4"
        opacity=".5"
        fill="none"
      />
      <path
        d="M178 146c10 10 18 8 28 2"
        stroke="#fff1d6"
        strokeWidth="3"
        strokeLinecap="round"
        opacity=".6"
        fill="none"
      />
      <path
        d="M258 200c10-6 20-4 26 4"
        stroke="#f5a524"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="264" cy="194" r="3" fill="#f5a524" opacity=".8" />
      <Garnish p={p} />
    </g>
  )
}

function Semifreddo({ id, p }) {
  const pistachios = [
    [166, 140],
    [194, 134],
    [218, 142],
    [244, 136],
    [180, 176],
    [226, 180],
  ]

  return (
    <g>
      <Plate id={id} p={p} />
      <ellipse cx="200" cy="214" rx="88" ry="12" fill="#000" opacity=".3" />
      <path
        d="M118 174l18-50c4-10 12-16 22-16h84c10 0 18 6 22 16l18 50-22 38H140l-22-38Z"
        fill="#e4d8ad"
      />
      <path
        d="M136 124c4-8 10-12 20-12h84c10 0 16 4 20 12l-16 30H152l-16-30Z"
        fill={`url(#${id}-green)`}
      />
      <path d="M152 154h96l14 20H138l14-20Z" fill="#f4ead0" opacity=".9" />
      <path d="M138 174h124l-18 30H156l-18-30Z" fill="#c9a15d" />
      {pistachios.map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="4" fill="#6f8a5e" opacity=".85" />
      ))}
      {[
        [148, 196],
        [176, 202],
        [214, 198],
        [246, 204],
      ].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="2.5" fill="#8a5a2b" opacity=".7" />
      ))}
      <path
        d="M176 116c8-8 20-6 26 4-10 6-20 6-26-4Z"
        fill={p.green}
        opacity=".8"
      />
      <Garnish p={p} />
    </g>
  )
}

function Pudding({ id, p }) {
  return (
    <g>
      <Plate id={id} p={p} />
      <ellipse cx="200" cy="214" rx="88" ry="12" fill="#000" opacity=".3" />
      <path
        d="M132 202c0-34 28-58 68-58s68 24 68 58c-20 14-40 18-68 18s-48-4-68-18Z"
        fill="#7a4a22"
      />
      <path
        d="M142 194c8-26 28-42 58-42s50 16 58 42c-18 10-36 14-58 14s-40-4-58-14Z"
        fill="#b97a3a"
      />
      <ellipse cx="200" cy="142" rx="36" ry="24" fill={`url(#${id}-cream)`} />
      <path
        d="M170 154c8 12 18 6 28 12s18-4 32 2"
        stroke="#fff4dc"
        strokeWidth="5"
        strokeLinecap="round"
        fill="none"
        opacity=".85"
      />
      <path
        d="M152 176c18-8 30 8 48 0s30 8 48 0"
        stroke="#e8c25a"
        strokeWidth="4"
        strokeLinecap="round"
        fill="none"
      />
      {[
        [160, 194],
        [236, 188],
        [214, 202],
      ].map(([x, y]) => (
        <ellipse
          key={`${x}-${y}`}
          cx={x}
          cy={y}
          rx="7"
          ry="4"
          fill="#8a5a2b"
          transform={`rotate(-14 ${x} ${y})`}
        />
      ))}
      <Garnish p={p} />
    </g>
  )
}

const MOTIFS = {
  burger: Burger,
  'double-burger': DoubleBurger,
  'smash-burger': SmashBurger,
  'chicken-burger': ChickenBurger,
  steak: Steak,
  brisket: Brisket,
  pasta: Pasta,
  tacos: Tacos,
  fries: Fries,
  corn: Corn,
  wings: Wings,
  salad: Salad,
  broccolini: Broccolini,
  drink: Drink,
  spritz: Spritz,
  coffee: Coffee,
  'cold-brew': ColdBrew,
  cake: Cake,
  cheesecake: Cheesecake,
  tart: Tart,
  semifreddo: Semifreddo,
  pudding: Pudding,
}

export default function FoodArt({
  motif = 'burger',
  palette = 'ember',
  className = '',
  label,
}) {
  const rawId = useId()
  const id = rawId.replace(/[^a-zA-Z0-9_-]/g, '')
  const colors = PALETTES[palette] ?? PALETTES.ember
  const Motif = MOTIFS[motif] ?? MOTIFS.burger

  return (
    <div
      className={`food-art ${className}`}
      style={{
        '--art-from': colors.from,
        '--art-mid': colors.mid,
        '--art-to': colors.to,
        '--art-glow': colors.glow,
      }}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : 'true'}
    >
      <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice">
        <Defs id={id} p={colors} />
        <Motif id={id} p={colors} />
      </svg>
    </div>
  )
}

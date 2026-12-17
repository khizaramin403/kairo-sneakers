/** Flat side-profile illustration of a colourway, for cards and the bag */
export default function SneakerArt({ colors: c, className = '' }) {
  const id = Object.values(c).join('').replace(/#/g, '')
  return (
    <svg viewBox="0 0 320 170" className={className} aria-hidden>
      <defs>
        <linearGradient id={`u${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".18" />
          <stop offset="1" stopColor="#000" stopOpacity=".12" />
        </linearGradient>
        <clipPath id={`c${id}`}>
          <path d="M28 120 C20 92 26 58 40 44 C52 34 72 34 84 40 L102 52 C130 66 168 74 206 82 C246 90 280 98 296 112 C304 120 302 130 292 132 L40 132 C32 132 29 127 28 120Z" />
        </clipPath>
      </defs>
      <ellipse cx="164" cy="160" rx="132" ry="6" fill="#000" opacity=".12" />
      {/* outsole + midsole */}
      <path d="M18 128 C18 150 34 152 60 152 L276 152 C300 152 314 140 312 126 L300 120 L24 120Z" fill="#1c1c1c" />
      <path d="M20 122 C18 142 34 146 60 146 L272 146 C296 146 310 134 306 118 C290 122 250 124 220 124 L28 116Z" fill={c.sole} />
      <path d="M20 122 C18 142 34 146 60 146 L272 146 C296 146 310 134 306 118" fill="none" stroke="#000" strokeOpacity=".08" strokeWidth="2" />
      {/* upper */}
      <g clipPath={`url(#c${id})`}>
        <rect width="320" height="170" fill={c.base} />
        <path d="M210 60 L320 60 L320 140 L196 140 C206 118 214 96 226 82Z" fill={c.toe} />
        <path d="M0 0 L66 0 C60 50 58 90 64 140 L0 140Z" fill={c.heel} />
        <path d="M0 116 L320 120 L320 140 L0 140Z" fill={c.toe} />
        <path d="M112 128 L150 62 L166 66 L130 130Z" fill={c.stripe} />
        <path d="M140 130 L176 70 L192 74 L158 132Z" fill={c.stripe} />
        <rect width="320" height="170" fill={`url(#u${id})`} />
      </g>
      {/* collar */}
      <path d="M42 46 C54 38 72 38 84 44 L96 52 C84 56 64 58 46 54Z" fill="#1b1b1b" />
      {/* tongue */}
      <path d="M96 52 C104 34 118 28 128 32 L124 64 Z" fill={c.base} stroke="#000" strokeOpacity=".08" />
      {/* laces */}
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i} transform={`translate(${128 + i * 16} ${62 + i * 4})`}>
          <rect x="-7" y="-2" width="16" height="4" rx="2" fill={c.laces} transform="rotate(-24)" />
          <circle cx="0" cy="4" r="1.6" fill="#888" />
        </g>
      ))}
      {/* heel tab */}
      <rect x="22" y="40" width="10" height="34" rx="3" fill={c.stripe} transform="rotate(-10 27 57)" />
    </svg>
  )
}

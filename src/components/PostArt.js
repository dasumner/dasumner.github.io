import React from "react"

// Small illustrations for the post cards, keyed by the "art" field in posts.js.
const Casino = () => (
  <svg viewBox="0 0 320 180" aria-hidden="true" focusable="false">
    {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
      const x = 34 + (i % 4) * 68
      const y = 18 + Math.floor(i / 4) * 76
      const odd = i === 6
      return (
        <g key={i} transform={odd ? `rotate(9 ${x + 24} ${y + 34})` : undefined}>
          <rect x={x} y={y} width="48" height="66" rx="6" fill={odd ? "#FF5E5B" : "#1A2233"} stroke={odd ? "#FF5E5B" : "#33405A"} strokeWidth="1.5" />
          <path d={`M${x + 24} ${y + 20} l11 14 l-11 14 l-11 -14 z`} fill={odd ? "#0A0E1A" : "#23C0B5"} />
        </g>
      )
    })}
  </svg>
)

const art = { casino: Casino }

const PostArt = ({ name }) => {
  const Art = art[name]
  return Art ? <Art /> : null
}

export default PostArt

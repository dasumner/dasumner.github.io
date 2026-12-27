import React, { useState } from "react"

// A made-up casino floor: 98 honest players and 2 cheats. The higher the score,
// the stranger the player's results look. Seeded, so every visitor sees the same floor.
const CHEATS = { 37: 2.6, 72: 1.3 }

const players = (() => {
  let seed = 21
  const random = () => {
    seed = (seed * 16807) % 2147483647
    return seed / 2147483647
  }
  return Array.from({ length: 100 }, (_, i) => {
    const score = Math.sqrt(-2 * Math.log(random())) * Math.cos(2 * Math.PI * random())
    return { cheat: i in CHEATS, score: i in CHEATS ? CHEATS[i] : score }
  })
})()

const CasinoFloor = () => {
  const [level, setLevel] = useState(0)
  const threshold = 3.2 - level * 0.026
  const flagged = players.filter((p) => p.score >= threshold)
  const caught = flagged.filter((p) => p.cheat).length
  const honest = flagged.length - caught

  return (
    <figure className="demo">
      <div className="floor" aria-hidden="true">
        {players.map((p, i) => (
          <span key={i} className={`seat${p.cheat ? ' cheat' : ''}${p.score >= threshold ? ' flagged' : ''}`}></span>
        ))}
      </div>
      <ul className="floor-key" aria-hidden="true">
        <li><span className="seat"></span>Honest player</li>
        <li><span className="seat cheat"></span>Cheat</li>
        <li><span className="seat flagged"></span>Alarm raised</li>
      </ul>
      <label className="floor-control">
        <span>How jumpy is the alarm?</span>
        <input type="range" min="0" max="100" value={level} onChange={(e) => setLevel(Number(e.target.value))} />
        <span className="floor-ends"><span>Relaxed</span><span>Jumpy</span></span>
      </label>
      <p className="floor-result" aria-live="polite">
        Cheats caught: <strong>{caught} of 2</strong>. Honest players bothered: <strong>{honest}</strong>.
      </p>
      <figcaption>A made-up casino floor with 100 players. You can see who the cheats are. The alarm can't.</figcaption>
    </figure>
  )
}

export default CasinoFloor

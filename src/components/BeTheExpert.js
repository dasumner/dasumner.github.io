import React, { useState } from "react"

const choices = ["Just lucky", "Counting cards", "Cheating"]

const cases = [
  {
    name: "Player one",
    computer: "Won nine hands in a row. Extremely unusual.",
    camera: "Bets the same $20 every time. Barely looks at the cards. Keeps chatting to the dealer, and makes a couple of plays no serious player would make.",
    answer: "Just lucky",
    why: "The results are strange, but the behavior isn't. Somebody has to be the luckiest person in the building tonight.",
    work: "At work, this is the day a news story sends a flood of real people to a website. The graph looks alarming. Nothing is wrong."
  },
  {
    name: "Player two",
    computer: "Bets jump from $25 to $300 and back again.",
    camera: "Says very little and watches every card that lands. The big bets only come out late, after a lot of small cards have already been dealt.",
    answer: "Counting cards",
    why: "This player is remembering which cards are gone and betting more when the odds improve. In Nevada that's legal if it's all done in your head. The casino can still ask them to leave.",
    work: "At work, this is a bot that reads every page on your site. It isn't breaking in, but you may still want to slow it down."
  },
  {
    name: "Player three",
    computer: "Small, steady wins. Nothing worth mentioning.",
    camera: "Keeps running a thumb along the corners of the cards. A few of those corners are now slightly bent, and the bets go up when the bent ones appear.",
    answer: "Cheating",
    why: "The quietest result on the list is the real problem. Bending cards so you can recognize them from the back is cheating, and the numbers alone barely noticed.",
    work: "At work, this is a stolen password. Every login looks perfectly normal, because the password is real."
  }
]

const BeTheExpert = () => {
  const [picks, setPicks] = useState({})

  return (
    <div className="expert">
      {cases.map((c, i) => {
        const pick = picks[i]
        return (
          <section key={c.name} className="demo expert-case" aria-labelledby={`case-${i}`}>
            <h3 id={`case-${i}`}>{c.name}</h3>
            <p><strong>The computer says:</strong> {c.computer}</p>
            <p><strong>You see on camera:</strong> {c.camera}</p>
            <div className="expert-choices">
              {choices.map((choice) => (
                <button
                  key={choice}
                  type="button"
                  aria-pressed={pick === choice}
                  className={pick && choice === c.answer ? 'right' : ''}
                  onClick={() => setPicks({ ...picks, [i]: choice })}
                >
                  {choice}
                </button>
              ))}
            </div>
            <div aria-live="polite">
              {pick && (
                <div className="expert-answer">
                  <p><strong>{pick === c.answer ? 'Good eye.' : `Not quite. The answer is "${c.answer.toLowerCase()}".`}</strong> {c.why}</p>
                  <p>{c.work}</p>
                </div>
              )}
            </div>
          </section>
        )
      })}
    </div>
  )
}

export default BeTheExpert

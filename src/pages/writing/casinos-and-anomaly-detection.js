import React from "react"
import PostLayout from "../../components/PostLayout"
import CasinoFloor from "../../components/CasinoFloor"
import BeTheExpert from "../../components/BeTheExpert"
import { posts } from "../../data/posts"

const post = posts.find((p) => p.slug === "/writing/casinos-and-anomaly-detection/")

const CasinoPost = () => (
  <PostLayout post={post}>
    <p>Someone at a blackjack table has just won nine hands in a row. Are they cheating?</p>
    <p>
      You can't tell yet, and neither can a computer. All either of you knows is that something
      unusual happened. Working out what it means is a different job, and casinos have been
      paying people to do that job for a very long time.
    </p>
    <p>
      I look after large websites for a living, and I have the same problem. Our tools are
      excellent at telling us that something looks odd. They're much worse at telling us whether
      we should worry.
    </p>

    <h2>Noticing is the easy part</h2>
    <p>
      The technical name for this is <strong>anomaly detection</strong>. You teach a computer what
      a normal day looks like, and it speaks up when today doesn't match. Your bank does it when it
      texts you about a strange purchase. Casinos do it with bets and winnings. I do it with
      website traffic.
    </p>
    <p>
      The catch is deciding how strange is strange enough. Here's a casino floor with 100 people
      on it. Two are cheating. Drag the slider to change how easily the alarm goes off.
    </p>
    <CasinoFloor />
    <p>
      Set it to relaxed and the cheats walk out with your money. Make it jumpy enough to catch
      both and you've also pulled aside a crowd of people who were just having a good night.
      There's no perfect setting, because lucky people and crooked people can look the same from
      far enough away.
    </p>
    <p>
      It's worse in real life. Real cheats are much rarer than two in a hundred, so nearly every
      alarm turns out to be nothing. If people hear enough false alarms, they stop listening.
    </p>

    <h2>Unusual doesn't mean wrong</h2>
    <p>
      This is where the expert comes in. Someone who knows the game isn't only looking at who's
      winning. They're looking at <em>how</em>. Have a go yourself. Three players, three calls to
      make.
    </p>
    <BeTheExpert />
    <p>
      The computer gave you a number. You used the bets, the hands, the mood at the table and
      what you know about people. That's what a <strong>human in the loop</strong> is: the machine
      points, and a person who understands the situation decides what it means.
    </p>

    <h2>Sometimes the computer sees nothing at all</h2>
    <p>
      In 2011, a gang walked into a Las Vegas casino to play baccarat. While
      the deck was being cut before the game, a hidden camera filmed the order of the cards, and
      someone off site worked out what was coming.
    </p>
    <p>
      The casino had card-tracking software. It was no help, because nobody had marked or swapped
      a single card. As far as the software could tell, it was a fair game. What gave the gang away
      was a person slipping up and security noticing. Months later, a surveillance manager in the
      Philippines spotted a camera hidden up a player's sleeve.
    </p>
    <p>
      Software finds the tricks it's been told to look for. People can notice that something feels
      off before anyone has a name for it.
    </p>

    <h2>My version of the card table</h2>
    <p>
      Not long ago, traffic to a group of websites I help look after climbed 40% in four months.
      The charts were clear that something had changed. They couldn't say what.
    </p>
    <p>
      The question that cracked it was a very human one: <em>who are all these people?</em> The
      number of people those sites serve hadn't grown, so where was the crowd coming from? It turned
      out that nearly all of the growth wasn't people. It was bots, many of them collecting pages
      for AI, and they kept changing how they behaved.
    </p>
    <p>
      Once we knew that, we could do something sensible about it. We slowed the bots down, blocked
      the bad ones, and started counting bots and people separately. The computer had the numbers
      all along. It took someone who knew the place to ask the right question.
    </p>

    <h2>How to be a good pit boss</h2>
    <p>
      None of this means a person should stare at every screen. Nobody can, and they'd miss things
      if they tried. The trick is giving each side the job it's good at.
    </p>
    <ul>
      <li><strong>Let the machine watch everything.</strong> It doesn't blink, get bored or go to lunch.</li>
      <li><strong>Let a person judge the strange stuff.</strong> Pick someone who knows what normal looks like here, not just in general.</li>
      <li><strong>Send the story, not just the alarm.</strong> "Player two's bets jump late in the deck" is useful. "Alert 4,117" isn't.</li>
      <li><strong>Tell the machine what you decided.</strong> Otherwise it'll wake you up for the same lucky tourist tomorrow.</li>
      <li><strong>Don't make everyone wait for the human.</strong> When the signal is clear and the damage is fast, let the machine freeze things first and have a person check right after. Your bank already does this with your card.</li>
    </ul>
    <p>
      That last one matters. A human in the loop should be there for judgment. If all they do is
      hold up the queue, you've put them in the wrong place.
    </p>
    <p>
      So, nine wins in a row. Cheating? Ask the computer and it'll tell you the odds. Then ask the
      person who's been watching that table all night.
    </p>

    <aside className="post-sources">
      <h2>Where the casino facts come from</h2>
      <ul>
        <li>The baccarat gang: <a href="https://www.popsci.com/technology/article/2011-06/spy-vs-spy-casinos-cant-see-cameras-hidden-gamblers-sleeves/">Popular Science, 2011</a></li>
        <li>Card counting, bent cards and Nevada law: <a href="https://702defense.com/blog/is-card-counting-a-crime-in-las-vegas/">a Las Vegas defense firm's guide</a></li>
      </ul>
      <p>The three players and the casino floor are made up.</p>
    </aside>
  </PostLayout>
)

export default CasinoPost

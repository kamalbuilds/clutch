export const dynamic = "force-dynamic";
import { buildClutchRounds, buildLeaderboard, goalReceipts, scoreGuess, type ClutchResult } from "@txline/core";
import { findFixture, resolveActiveFixtureId, loadDemoScores } from "@/lib/data";
import { ProductHistory } from "@/app/ProductHistory";
import { clutchHistory } from "@/lib/histories";

const players = [
  { name: "Kamal", drift: 1 },
  { name: "Mina", drift: -4 },
  { name: "Leo", drift: 7 },
  { name: "Nora", drift: -10 },
];

export default async function ClutchPage() {
  const fixture = await findFixture(await resolveActiveFixtureId());
  const scores = await loadDemoScores(fixture.FixtureId);
  const rounds = buildClutchRounds(fixture, scores).slice(0, 4);
  const receipts = goalReceipts(fixture, scores).slice(0, 4);
  const resultsByPlayer: Record<string, ClutchResult[]> = {};
  for (const player of players) {
    resultsByPlayer[player.name] = rounds.map((round, index) => ({
      ...scoreGuess(round, Math.max(round.min, Math.min(round.max, round.answerMinute + player.drift + index))),
      player: player.name,
    }));
  }
  const leaderboard = buildLeaderboard(resultsByPlayer);
  const firstRound = rounds[0];
  const history = await clutchHistory(fixture.FixtureId);

  return (
    <>
      <section className="hero">
        <div>
          <div className="kicker">Viral fan room for Solana Mobile</div>
          <h1>Clutch turns every goal into a shareable game.</h1>
          <div className="compliance-badge">Play-money points demo. No real wagering.</div>
          <p className="lead">
            Real TxLINE score updates launch a one-thumb prediction round, a haptic-style receipt, and a sharpest-fan board.
            Web and Seeker users join the same room from the same link.
          </p>
          <div className="actions">
            <a className="button primary" href="/api/clutch">Open Clutch API</a>
            <a className="button" href="#room">Enter match room</a>
          </div>
        </div>
        <div className="panel">
          <div className="kicker">Live room</div>
          <h3>{fixture.Participant1} vs {fixture.Participant2}</h3>
          <div className="stat-row">
            <div className="stat"><strong>{rounds.length}</strong><span>slider rounds</span></div>
            <div className="stat"><strong>{receipts.length}</strong><span>goal receipts</span></div>
            <div className="stat"><strong>{leaderboard[0]?.points ?? 0}</strong><span>top score</span></div>
          </div>
        </div>
      </section>

      <section id="room" className="section split">
        <div className="panel">
          <div className="kicker">Second Slider</div>
          <h2>{firstRound?.prompt ?? "Waiting for next event."}</h2>
          <p className="lead">Slide to the minute. Closest fan wins the room.</p>
          {firstRound ? (
            <div className="slider-card">
              <div className="slider-track">
                <span style={{ left: `${Math.min(100, (firstRound.answerMinute / firstRound.max) * 100)}%` }} />
              </div>
              <div className="meta">
                <span>answer {firstRound.answerMinute}'</span>
                <span>seq {firstRound.answerSeq}</span>
                <span>stat proof ready</span>
              </div>
            </div>
          ) : null}
          <div className="notice">Viral loop: push from verified goal, slide, share receipt, invite group chat, climb room board.</div>
        </div>

        <div className="feed">
          {receipts.map((receipt) => (
            <article className="feed-item" key={receipt.id}>
              <div className="meta">
                <span>{receipt.latencyBadge}</span>
                <span>minute {receipt.minute}'</span>
                <span>seq {receipt.seq}</span>
              </div>
              <h3>{receipt.headline}</h3>
              <p>{receipt.fixtureLabel}. Score {receipt.score}. Tap to call the next goal.</p>
              <p className="mono accent">{receipt.validationEndpoint}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section panel">
        <div className="kicker">Sharpest fan board</div>
        <table className="table">
          <thead>
            <tr><th>Fan</th><th>Points</th><th>Accuracy</th><th>Best streak</th></tr>
          </thead>
          <tbody>
            {leaderboard.map((row) => (
              <tr key={row.player}>
                <td>{row.player}</td>
                <td className="mono">{row.points}</td>
                <td className="mono">{row.accuracy}%</td>
                <td className="mono">{row.bestStreak}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <ProductHistory title="Clutch room history" items={history} />
    </>
  );
}

export const dynamic = "force-dynamic";
import { buildClutchRounds, goalReceipts } from "@txline/core";
import { findFixture, resolveActiveFixtureId, loadDemoScoresWithSource } from "@/lib/data";
import { jsonOk, withRouteErrors } from "@/lib/api";

export const GET = withRouteErrors(async () => {
  const fixture = await findFixture(await resolveActiveFixtureId());
  const { scores, source: scoresSource } = await loadDemoScoresWithSource(fixture.FixtureId);
  const rounds = buildClutchRounds(fixture, scores);
  const receipts = goalReceipts(fixture, scores);
  return jsonOk({ ok: true, fixture, rounds, receipts, source: scoresSource === "live" ? "txline-devnet-score-snapshot" : "sample-score-replay", sources: { scores: scoresSource } });
});

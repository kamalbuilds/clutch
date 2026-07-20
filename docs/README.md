# Clutch

Clutch is a TxLINE-powered live football room for one-thumb prediction rounds and proof-backed receipts.

## Live URLs

- App: https://clutchcup.vercel.app/
- Clutch API: `/api/clutch`
- Product history: `/api/history`
- Health: `/api/health`
- Score proof proxy: `/api/scores/stat-validation?fixtureId={fixtureId}&seq={seq}&statKeys=1,2`

## Environment

Set on Vercel Production:

- `TXLINE_NETWORK=devnet`
- `TXLINE_JWT`
- `TXLINE_API_TOKEN`
- `NEXT_PUBLIC_SITE_URL=https://clutchcup.vercel.app`
- `NEXT_PUBLIC_PRODUCT_TITLE=Clutch`

## Demo script

1. Open the app.
2. Show the selected live TxLINE fixture.
3. Explain the one-thumb slider round.
4. Show proof-backed goal receipt history.
5. Open `/api/history` and one score proof endpoint.
6. Close with the viral loop: live moment, prediction, receipt, invite, leaderboard.

No real-money wagering is offered. All points are play-money demo points.

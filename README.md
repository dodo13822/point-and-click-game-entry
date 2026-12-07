# The Keeper's Last Light

[![make.fun](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/dodo13822/point-and-click-game-entry/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/dodo13822/point-and-click-game-entry/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)

A complete original point and click game for the make.fun best-point-and-click-game-20261206-2000 bounty. It plays offline in a desktop browser from the static files under `game/`, with no network requests and no build step.

## The story

A storm night at the Grey Gull lighthouse. Old Maren, the keeper, can no longer climb the tower, and the great lamp has gone dark with a ship due by midnight. You are her apprentice, Wren. Find the spare wick in her locked sea chest, fit it into the wall lantern, oil it, and light it — before the ship comes in.

## How to play

Click the three glowing places in the study: talk to Maren, open the sea chest, and light the wall lantern. Your satchel holds exactly two things — a Brass Key and a flask of Lamp Oil. Click an item to hold it, then click something in the room to use it on that thing. The wrong item gives you a hint, not a punishment. Maren remembers what you have already done, so her words change as the night goes on. Light the lantern and the beam sweeps out to sea.

## Controls

- Mouse: click hotspots and inventory items.
- `1` / `2`: hold the Brass Key / Lamp Oil.
- `Tab`: move between hotspots, `Enter`: use the focused one.
- `M`: mute the sounds. `R`: restart the night.

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080 in desktop Chrome. Sounds are made with WebAudio oscillators; there are no sound files and no network requests.

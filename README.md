[![make.fun · best-card-game-20261218-0000](https://make.fun/badge/best-card-game-20261218-0000.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![rank](https://make.fun/badge/best-card-game-20261218-0000/y1923583740-gif/card-game-20261218/rank.svg)](https://make.fun/bounty/best-card-game-20261218-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![reward](https://make.fun/badge/best-card-game-20261218-0000/y1923583740-gif/card-game-20261218/reward.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)

# EMBERFALL DUEL — a deck-building card battler

Duel five Ash Wardens in turn-based card combat. Spend energy on attack,
guard, burn and skill cards; chain two cards of one suit for a **combo**
(+3 power) and three for a **surge** (+1 energy, draw 1); read the Warden's
telegraphed **intent** and block the heavy blows before they land. Every
victory lets you draft one of three new cards into your deck and mend 6 HP —
your deck grows as the Wardens (Ash Squire → Ember Knight → Cinder Witch →
Obsidian Golem → THE ASH WARDEN) grow meaner. Beat all five to take the
ember crown; fall, and the ashes keep your score.

## How to play

- **Mouse:** click a card in your hand to play it; click **END TURN** when done.
- **Keyboard:** `1`–`7` play the matching card, `SPACE` / `ENTER` ends the
  turn, `M` toggles sound, `R` restarts after a win or loss.
- Cards show their energy cost (blue gem), suit (♠ ♥ ♦ ♣), type and effect.
  Unaffordable cards grey out. Block absorbs damage and fades each round;
  Burn ticks at the start of the burning fighter's turn; Thorns bite attackers.
- Pick **STORY / NORMAL / BRUTAL** on the title screen. Score rewards damage,
  combos, surges, victories and surviving HP.

## Files

- `game/index.html` — the whole game: one self-contained file, no network
  requests, no external assets (art is CSS + emoji, sound is WebAudio-synthesized).
  Open it in desktop Chrome and play. `?shot=title|battle|victory|defeat`
  stages deterministic scenes for screenshots.
- `screenshots/` — real renders of the game (battle, title, victory draft, defeat).
- `main.ts` — hand-in program: copies `game/` + `screenshots/` to
  `MAKEFUN_OUTPUT_DIR` (or `/output`) and writes `dossier.json` via
  `vendor/makefun-game.ts` (the make.fun kit library, unchanged).
- `LICENSE` — MIT.

## Run the hand-in locally

```sh
MAKEFUN_OUTPUT_DIR=/tmp/card-out node main.ts   # Node 22+
```

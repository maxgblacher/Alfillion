# Alfillion

One question, one answer, two minutes. The rarer your answer, the deeper you dive.
An unofficial fan-made game inspired by Krillion, not affiliated with it.

## Play
`index.html` is the whole game. Open it in a browser or put it on any static host.

## Make your own
1. Copy `names.example.json` to `names.json` and edit the question, answers, nicknames and points (10, 15, 30, 60, 85, 100).
2. `shared` lists short forms that could mean more than one answer.
3. Run `node build.js` to write `index.html`.

Do not commit `names.json`. Answers are hashed in `index.html`, which hides them from casual
reading but does not stop someone testing guesses.

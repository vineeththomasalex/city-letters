# City Letters

[Explore the model](https://vineeththomasalex.github.io/city-letters/) · [Model code](src/model.ts) · [Training script](scripts/train.ts) · [Data](data/README.md)

If **g** is the most likely letter after **Lon**, why does **London** beat
**Longxi**? City Letters lets you step through the answer with a real, tiny
character language model trained from scratch in TypeScript.

![City Letters: interactive branches for Lon and the two competing completions](screenshot.png)

## Try it

- **Whole names:** Type a prefix, follow a branch, or press Enter for the most
  likely token. Compare two routes, including the probability of stopping.
- **Attention:** Switch between `Lon` and `Con`. Turn all heads off and the
  predictions become identical: only the final `n` is visible to the shortcut.
  The score view shows how much each input position contributes to the gap
  between the two leading choices.
- **Training:** Rewind to pass 0. Watch the same prompt at each checkpoint
  and compare the learned chances with literal counts in the dataset.
- **Invent names:** Change temperature while holding the random draws fixed.
  Sampling can produce names outside the training list. Absence from the list
  does not prove that a place is fictional.
- **Runtime:** Open the inspector and compare `S` with `San`. Each next-letter
  prediction scores 28 choices, but the worker has many more complete names to
  rank for the shorter prefix. Watch the context fill up and try muting heads.

## Reading the runtime inspector

The main thread times the current prediction. The ranking worker times scoring
and sorting, excluding message delivery, loading weights and rendering. These
are elapsed times, **not CPU usage**. A single prediction may be shorter than
the browser's clock resolution. **Run speed test** warms up a separate worker
and times 1,000 repeated predictions at the same input, training pass and
attention settings. It measures prediction throughput, not typing or generation
speed. Changing those settings discards the result.

The optional [Compute Pressure API](https://developer.mozilla.org/en-US/docs/Web/API/Compute_Pressure_API)
reports a broad device-wide state, not a percentage or load attributable to
this page. Observation stops when you close the inspector. The browser can
limit its logical processor count or withhold pressure readings entirely.
Weight sizes describe Float32 data, not total browser memory. Nothing is sent
to an analytics or inference service.

## How it works

The vocabulary contains `a` through `z`, a space and a shared start/stop token.
For each visible prefix the model predicts one of these 28 tokens. It uses
up to 12 positions, including the start marker when it still fits.

| Learned component | Parameters |
| --- | ---: |
| Last-token shortcut (28 by 28) | 784 |
| Three heads, each with 8-dimensional query, key, value, output and relative-distance tables | 2,976 |
| **Total** | **3,760** |

Each head compares the last token's query with keys and relative positions,
then uses softmax to mix the input values. The heads add directly to the
shortcut scores, so we can decompose a score difference exactly. Attention
weights alone do not tell you which letter was favored. A final softmax turns
the combined scores into a distribution.

The trainer uses next-token cross-entropy, handwritten backpropagation and
Adam on 7,083 distinct normalized Natural Earth place names. It saves the
random initialization and ten training passes. Each snapshot is 15,040 bytes
of Float32 weights. This small attention-only network illustrates some of
the same ideas as a large language model; it is not a full GPT or a chatbot.

The training slider **replays saved weights**. Predictions are computed live
in the browser. A Web Worker scores matching names by summing the log
probabilities of every remaining token, including Stop. The percentages are
raw sequence probabilities, not normalized across the shortlist. This
naturally favors short endings. Sampling instead uses the model without
restricting choices to that list, with a cap of 24 generated characters.

## Run locally

Use Node.js 22.18+ or a recent 24+ release with TypeScript type stripping.
The checkpoints are included. No API key, backend, GPU or ML framework is
required.

```sh
npm ci
npm run dev
```

To reproduce the model or check the production build:

```sh
npm run train
npm test
npm run lint
npm run build
npx playwright install chromium
npm run test:e2e
```

`npm run preview` serves the production bundle under `/city-letters/`.
`npm run deploy` publishes only the built `dist` directory to the configured
repository's `gh-pages` branch. Change `base` in `vite.config.ts` when
hosting under a different project name.

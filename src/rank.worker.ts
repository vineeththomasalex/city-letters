import { cityModel } from './model.ts';

type Input = { prefix: string; mask: number; weights: Float32Array };
export type Request = Input & { id: number; matches: string[] };
export type Benchmark = Input & { repetitions: number };
export type Ranking = { id: number; names: string[]; steps: number; elapsed: number };

const model = cityModel();

self.onmessage = ({ data }: MessageEvent<Request | Benchmark>) => {
  const { prefix, mask, weights } = data;
  model.load(weights);

  if ('repetitions' in data) {
    // Warm up outside the timed batch. Single predictions often take less than one clock tick.
    for (let i = 0; i < 32; i++) model.predict(prefix, mask);
    const start = performance.now();
    for (let i = 0; i < data.repetitions; i++) model.predict(prefix, mask);
    self.postMessage(performance.now() - start);
    return;
  }

  let steps = 0;
  const start = performance.now();
  const names = data.matches.map(name => {
    const route = model.score(prefix, name, mask);
    steps += route.steps.length;
    return { name, score: route.logProbability };
  }).sort((a, b) => b.score - a.score).map(row => row.name);
  self.postMessage({ id: data.id, names, steps, elapsed: performance.now() - start } satisfies Ranking);
};

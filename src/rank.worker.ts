import { cityModel } from './model.ts';

export type Request = { id: number; prefix: string; mask: number; weights: Float32Array; matches: string[] };
export type Ranking = { id: number; names: string[] };

const model = cityModel();

self.onmessage = ({ data }: MessageEvent<Request>) => {
  const { id, prefix, mask, weights, matches } = data;
  model.load(weights);
  const names = matches.map(name => ({ name, score: model.score(prefix, name, mask).logProbability }))
    .sort((a, b) => b.score - a.score)
    .map(row => row.name);
  self.postMessage({ id, names } satisfies Ranking);
};

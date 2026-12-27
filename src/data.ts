import rawNames from '../data/places.txt?raw';
import weightsUrl from '../data/checkpoints.f32?url';
import training from '../data/training.json';
import { cityModel, readNames } from './model.ts';

export const names = readNames(rawNames);
export const known = new Set(names);
export const losses = training.losses;
export const finalPass = losses.length;

export function createModelWorker() {
  return new Worker(new URL('./rank.worker.ts', import.meta.url), { type: 'module' });
}

export async function loadRun() {
  const response = await fetch(weightsUrl);
  if (!response.ok) throw new Error(`Unable to load weights (HTTP ${response.status}).`);
  const weights = new Float32Array(await response.arrayBuffer());
  if (weights.length !== (finalPass + 1) * training.parameters || names.length !== training.names) {
    throw new Error('The training data and checkpoints do not match.');
  }
  return Array.from({ length: finalPass + 1 }, (_, i) => {
    const model = cityModel();
    model.load(weights.subarray(i * training.parameters, (i + 1) * training.parameters));
    return model;
  });
}

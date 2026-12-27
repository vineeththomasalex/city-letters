import { readFileSync, writeFileSync } from 'node:fs';
import { cityModel, readNames } from '../src/model.ts';

const data = new URL('../data/', import.meta.url);
const names = readNames(readFileSync(new URL('places.txt', data), 'utf8'));
const model = cityModel();
const epochs = 10;
const checkpoints = new Float32Array((epochs + 1) * model.parameterCount);
const losses: number[] = [];

checkpoints.set(model.snapshot());
for (let epoch = 1; epoch <= epochs; epoch++) {
  const loss = model.trainEpoch(names);
  if (!Number.isFinite(loss)) throw new Error(`Training diverged at epoch ${epoch}.`);
  losses.push(loss);
  checkpoints.set(model.snapshot(), epoch * model.parameterCount);
  console.log(`Pass ${epoch}/${epochs}: ${loss.toFixed(4)} mean loss per character`);
}
const run = { names: names.length, parameters: model.parameterCount, losses };
writeFileSync(new URL('checkpoints.f32', data), checkpoints);
writeFileSync(new URL('training.json', data), JSON.stringify(run, null, 2) + '\n');
console.log(`Trained on ${run.names} names; ${run.parameters} parameters.`);

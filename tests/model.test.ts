import { strict as assert } from 'node:assert';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { alphabet, cityModel, distribution, readNames } from '../src/model.ts';

const data = new URL('../data/', import.meta.url);
const names = readNames(readFileSync(new URL('places.txt', data), 'utf8'));
const run = JSON.parse(readFileSync(new URL('training.json', data), 'utf8'));
const bytes = readFileSync(new URL('checkpoints.f32', data));
const snapshots = new Float32Array(bytes.buffer, bytes.byteOffset, bytes.length / 4);
const model = cityModel();
const size = model.parameterCount;
model.load(snapshots.slice(-size));

test('retraining the first pass reproduces the checkpoint shown in the training view', () => {
  const rebuilt = cityModel();
  assert.equal(names.length, run.names);
  assert.equal(snapshots.length, size * (run.losses.length + 1));
  assert.deepEqual(rebuilt.snapshot(), snapshots.slice(0, size));
  const loss = rebuilt.trainEpoch(names);
  assert.ok(Math.abs(loss - run.losses[0]) < 1e-5);
  assert.ok(rebuilt.snapshot().every((value, i) => Math.abs(value - snapshots[size + i]) < 1e-4));
  assert.throws(() => rebuilt.load(snapshots.subarray(1, size)), /checkpoint/);
});

test('attention contributions plus the shortcut explain the log odds, even with heads muted', () => {
  for (const input of ['', 'lon', 'con', 'port ', 'colonia del sacramento']) {
    for (const mask of [0, 1, 5, 7]) {
      const p = model.predict(input, mask);
      const [a, b] = p.letters;
      const result = p.compare(a.token, b.token);
      const sum = result.positions.flatMap(row => row.contributions).reduce((x, y) => x + y, result.shortcut);
      assert.ok(Math.abs(sum - Math.log(a.probability / b.probability)) < 1e-6);
      assert.ok(Math.abs(p.letters.reduce((s, item) => s + item.probability, 0) - 1) < 1e-8);
    }
  }
  assert.deepEqual(model.predict('lon', 0).letters, model.predict('con', 0).letters);
  assert.notDeepEqual(model.predict('lon').letters, model.predict('con').letters);
});

test('a whole name needs every character and the stop decision, not just the first prediction', () => {
  const [best] = model.predict('lon').letters;
  const routes = names.filter(s => s.startsWith('lon')).map(s => model.score('lon', s))
    .sort((a, b) => b.logProbability - a.logProbability);
  assert.equal(best.token, 'g');
  assert.equal(routes[0].name, 'london');
  assert.equal(routes[0].steps.map(step => step.token).join(''), 'don$');
  const path = routes[0].steps.reduce((product, step) => product * step.probability, 1);
  assert.ok(Math.abs(path - Math.exp(routes[0].logProbability)) < 1e-10);
  assert.deepEqual(model.score('york', 'york').steps.map(x => x.token), ['$']);
});

test('temperature changes sampling without changing the underlying model', () => {
  const prediction = model.predict('san');
  const low = distribution(prediction.logits, 0.4), high = distribution(prediction.logits, 1.6);
  assert.ok(Math.max(...low) > Math.max(...high));
  assert.equal(low.length, alphabet.length);
  assert.deepEqual(model.sample('san', 1, 7, () => 0), { name: 'san', stopped: true });
  assert.equal(model.sample('san', 1, 7, () => 0.999).stopped, false);
  assert.deepEqual(prediction.letters, model.predict('san').letters);
});

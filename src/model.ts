export const boundary = '$';
export const alphabet = `${boundary} abcdefghijklmnopqrstuvwxyz`;
export const contextSize = 12;
export const nameLimit = 64;
export const sampleLength = 24;
export const headCount = 3;
export const allHeads = (1 << headCount) - 1;
const width = 8;
const scale = 1 / Math.sqrt(width);

export function fold(text: string) {
  return text.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '');
}

export function readNames(text: string) {
  const names = text.split(/\r?\n/).map(line => fold(line).replace(/[^a-z]+/g, ' ').trim());
  return [...new Set(names.filter(Boolean))].sort();
}

function tokenId(letter: string) {
  const index = alphabet.indexOf(letter);
  if (index < 0 || letter.length !== 1) throw new Error(`Unknown token: ${letter}`);
  return index;
}

function tokens(name: string) {
  if (name.includes(boundary)) throw new Error('A name cannot contain the start/stop marker.');
  return Array.from(name, tokenId);
}

function dot(a: ArrayLike<number>, b: ArrayLike<number>) {
  let total = 0;
  for (let i = 0; i < a.length; i++) total += a[i] * b[i];
  return total;
}

function add(target: Float32Array | Float64Array, source: ArrayLike<number>, factor: number) {
  for (let i = 0; i < target.length; i++) target[i] += factor * source[i];
}

function softmax(scores: Float64Array) {
  const max = Math.max(...scores);
  let total = 0;
  for (let i = 0; i < scores.length; i++) {
    scores[i] = Math.exp(scores[i] - max);
    total += scores[i];
  }
  for (let i = 0; i < scores.length; i++) scores[i] /= total;
  return scores;
}

export function distribution(logits: Float64Array, temperature: number) {
  if (!Number.isFinite(temperature) || temperature <= 0) throw new Error('Temperature must be positive.');
  return softmax(logits.map(score => score / temperature));
}

type Row = { weight: Float32Array; grad: Float32Array; mean: Float32Array; variance: Float32Array };
export type Step = { token: string; probability: number };
export type Route = { name: string; steps: Step[]; logProbability: number };

export function cityModel(seed = 42) {
  function random() {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
    return seed / 4294967296;
  }
  const rows: Row[] = [];
  function matrix(count: number, columns = width) {
    return Array.from({ length: count }, () => {
      const row = {
        weight: Float32Array.from({ length: columns }, () => (random() * 2 - 1) * scale),
        grad: new Float32Array(columns),
        mean: new Float32Array(columns),
        variance: new Float32Array(columns),
      };
      rows.push(row);
      return row;
    });
  }

  const size = alphabet.length;
  const base = matrix(size, size);
  const heads = Array.from({ length: headCount }, () => ({
    query: matrix(size), key: matrix(size), distance: matrix(contextSize),
    value: matrix(size), output: matrix(size),
  }));
  const parameterCount = rows.reduce((sum, row) => sum + row.weight.length, 0);

  function snapshot() {
    const weights = new Float32Array(parameterCount);
    let offset = 0;
    for (const { weight } of rows) {
      weights.set(weight, offset);
      offset += weight.length;
    }
    return weights;
  }

  function load(weights: Float32Array) {
    if (weights.length !== parameterCount || !weights.every(Number.isFinite)) {
      throw new Error('Invalid City Letters checkpoint. Reload to get the current weights.');
    }
    let offset = 0;
    for (const { weight } of rows) {
      weight.set(weights.subarray(offset, offset + weight.length));
      offset += weight.length;
    }
  }

  // Only the prefix is visible. Each head mixes letter values using the last
  // letter's query, the input letter's key and its distance from the cursor.
  function forward(input: number[], mask: number) {
    const last = input[input.length - 1];
    const logits = Float64Array.from(base[last].weight);
    const cache = heads.map((head, index) => {
      const query = head.query[last].weight;
      const attention = softmax(Float64Array.from(input, (id, i) =>
        scale * (dot(query, head.key[id].weight) + dot(query, head.distance[input.length - i - 1].weight))));
      const mix = new Float64Array(width);
      for (let i = 0; i < input.length; i++) add(mix, head.value[input[i]].weight, attention[i]);
      const active = Boolean(mask & (1 << index));
      if (active) {
        for (let t = 0; t < size; t++) logits[t] += dot(mix, head.output[t].weight);
      }
      return { attention, mix, query, head, active };
    });
    return { cache, last, logits };
  }

  function predict(prefix: string, mask = allHeads) {
    const input = [0, ...tokens(prefix)].slice(-contextSize);
    const { cache, last, logits } = forward(input, mask);
    const probabilities = distribution(logits, 1);
    const letters = Array.from(alphabet, (token, i) => ({ token, probability: probabilities[i] }))
      .sort((a, b) => b.probability - a.probability);

    // This architecture adds the head outputs directly to the logits. That
    // lets us decompose an exact score difference, not just visualize attention.
    function compare(first: string, second: string) {
      const a = tokenId(first), b = tokenId(second);
      const shortcut = base[last].weight[a] - base[last].weight[b];
      const positions = input.map((id, i) => ({
        token: alphabet[id],
        contributions: cache.map(({ head, attention, active }) => {
          const value = head.value[id].weight;
          if (!active) return 0;
          return attention[i] * (dot(value, head.output[a].weight) - dot(value, head.output[b].weight));
        }),
      }));
      return { shortcut, positions, margin: logits[a] - logits[b] };
    }
    return { letters, logits, compare, attention: cache.map(row => row.attention) };
  }

  function score(prefix: string, name: string, mask = allHeads): Route {
    if (!name.startsWith(prefix)) throw new Error('Name must start with the supplied prefix.');
    const input = [0, ...tokens(prefix)].slice(-contextSize);
    const steps: Step[] = [];
    let logProbability = 0;
    for (const id of [...tokens(name.slice(prefix.length)), 0]) {
      const probability = softmax(forward(input, mask).logits)[id];
      logProbability += Math.log(probability);
      steps.push({ token: alphabet[id], probability });
      input.push(id);
      if (input.length > contextSize) input.shift();
    }
    return { name, steps, logProbability };
  }

  function sample(prefix: string, temperature: number, mask = allHeads, draw = Math.random) {
    let name = prefix;
    const input = [0, ...tokens(prefix)].slice(-contextSize);
    for (let i = 0; i < sampleLength && name.length < nameLimit; i++) {
      const chances = distribution(forward(input, mask).logits, temperature);
      let pick = draw(), id = 0;
      while (id < size - 1 && pick >= chances[id]) pick -= chances[id++];
      if (id === 0) return { name, stopped: true };
      name += alphabet[id];
      input.push(id);
      if (input.length > contextSize) input.shift();
    }
    return { name, stopped: false };
  }

  // Backpropagate one next-character cross-entropy loss into a batch.
  function accumulate(input: number[], target: number) {
    const { cache, last, logits } = forward(input, allHeads);
    const error = softmax(logits);
    const loss = -Math.log(error[target]);
    error[target]--;
    add(base[last].grad, error, 1);
    for (const { attention, mix, query, head } of cache) {
      const delta = new Float64Array(width);
      for (let t = 0; t < size; t++) {
        add(head.output[t].grad, mix, error[t]);
        add(delta, head.output[t].weight, error[t]);
      }
      const average = dot(delta, mix);
      for (let i = 0; i < input.length; i++) {
        const id = input[i], distance = input.length - 1 - i;
        add(head.value[id].grad, delta, attention[i]);
        const ds = scale * attention[i] * (dot(delta, head.value[id].weight) - average);
        add(head.key[id].grad, query, ds);
        add(head.distance[distance].grad, query, ds);
        add(head.query[last].grad, head.key[id].weight, ds);
        add(head.query[last].grad, head.distance[distance].weight, ds);
      }
    }
    return loss;
  }

  let step = 0;
  function adam(batchSize: number) {
    step++;
    const rate = 0.01 * Math.sqrt(1 - 0.999 ** step) / (1 - 0.9 ** step);
    for (const { weight, grad, mean, variance } of rows) {
      for (let i = 0; i < weight.length; i++) {
        const g = grad[i] / batchSize;
        mean[i] = 0.9 * mean[i] + 0.1 * g;
        variance[i] = 0.999 * variance[i] + 0.001 * g * g;
        weight[i] -= rate * mean[i] / (Math.sqrt(variance[i]) + 1e-8);
        grad[i] = 0;
      }
    }
  }

  function trainEpoch(names: string[]) {
    if (!names.length) throw new Error('Training requires place names.');
    const sequences = names.map(name => [0, ...tokens(name), 0]);
    for (let i = sequences.length - 1; i > 0; i--) {
      const j = Math.floor(random() * (i + 1));
      [sequences[i], sequences[j]] = [sequences[j], sequences[i]];
    }
    let loss = 0, count = 0, batch = 0;
    for (const sequence of sequences) {
      for (let i = 1; i < sequence.length; i++) {
        loss += accumulate(sequence.slice(Math.max(0, i - contextSize), i), sequence[i]);
        count++;
        if (++batch === 128) {
          adam(batch);
          batch = 0;
        }
      }
    }
    if (batch) adam(batch);
    return loss / count;
  }

  return { parameterCount, snapshot, load, predict, score, sample, trainEpoch };
}

export type CityModel = ReturnType<typeof cityModel>;
export type Prediction = ReturnType<CityModel['predict']>;

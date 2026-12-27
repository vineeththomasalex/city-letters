import { useEffect, useRef, useState } from 'react';
import { createModelWorker, names } from './data.ts';
import { label, percent, title } from './display.ts';
import { boundary, type CityModel, type Route, type Step } from './model.ts';
import type { Ranking, Request } from './rank.worker.ts';

type Query = { prefix: string; mask: number; model: CityModel };
type Follow = (name: string, done?: boolean) => void;
type Result = Query & ({ ranking: Ranking; error?: never } | { error: string; ranking?: never });

export function useRanking({ prefix, mask, model }: Query, enabled: boolean) {
  const worker = useRef<Worker | null>(null);
  const serial = useRef(0);
  const [result, setResult] = useState<Result>();

  useEffect(() => {
    if (!enabled) return;
    const instance = createModelWorker();
    worker.current = instance;
    return () => instance.terminate();
  }, [enabled]);

  useEffect(() => {
    const instance = worker.current;
    if (!enabled || !prefix || !instance) return;
    const id = ++serial.current;
    const matches = names.filter(name => name.startsWith(prefix));
    const timer = window.setTimeout(() => {
      instance.postMessage({ id, prefix, mask, weights: model.snapshot(), matches } satisfies Request);
    }, matches.length > 100 ? 80 : 0);
    instance.onmessage = ({ data }: MessageEvent<Ranking>) => {
      if (data.id === id) setResult({ prefix, mask, model, ranking: data });
    };
    instance.onerror = event => setResult({ prefix, mask, model, error: event.message || 'Ranking stopped.' });
    return () => window.clearTimeout(timer);
  }, [enabled, prefix, mask, model]);

  if (enabled && result?.model === model && result.mask === mask && result.prefix === prefix) return result;
}

type JourneyProps = { route: Route; prefix: string; follow: Follow; letters: Step[] };

function Journey({ route, prefix, follow, letters }: JourneyProps) {
  const rank = letters.findIndex(item => item.token === route.steps[0].token);
  return (
    <div className="journey" data-rank={rank}>
      <div className="destination">
        <strong>{title(route.name)}</strong>
        <span aria-label="Chance of the entire ending">{percent(Math.exp(route.logProbability))}</span>
      </div>
      <div className="stops">
        <span className="route-start">{title(prefix)}</span>
        {route.steps.map(({ token, probability }, i) => {
          const part = route.name.slice(0, prefix.length + i + 1);
          const stop = token === boundary;
          return (
            <button key={i} onClick={() => follow(part, stop)}
              aria-label={`${stop ? 'Stop at' : 'Follow to'} ${title(part)}, ${percent(probability)}`}>
              <span>{label(token)}</span>
              <span>{percent(probability)}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function explain(prefix: string, winner: Route, other?: Route) {
  if (!other) return 'Only one name in the training list starts this way. The model can still generate other endings.';
  if (other.steps[0].probability > winner.steps[0].probability) {
    let lead = 0;
    for (let i = 0; i < other.steps.length; i++) {
      lead += Math.log(other.steps[i].probability) - Math.log(winner.steps[i]?.probability ?? 1);
      if (lead < 0) {
        const before = title(other.name.slice(0, prefix.length + i));
        return `“${label(other.steps[0].token)}” has the better start. But after “${before}”, the chance of “${label(other.steps[i].token)}” is just ${percent(other.steps[i].probability)}. That’s where the lead changes.`;
      }
    }
  }
  return 'The model doesn’t choose a destination first. It predicts one character, adds it to the input and predicts again.';
}

type PlacesProps = Query & { result?: Result; follow: Follow; letters: Step[]; invent: () => void };

export function Places({ prefix, mask, model, result, follow, letters, invent }: PlacesProps) {
  const [comparison, setComparison] = useState('');
  if (!prefix) return <div className="message"><h2>Start with a letter</h2><p>Type a prefix above to compare places, or sample a first letter from the model.</p></div>;
  if (!result) return <div className="message" role="status">Scoring matching names…</div>;
  if (!result.ranking) return <div className="message" role="alert">Cannot rank names: {result.error} Reload the page to try again.</div>;
  const [first, ...alternatives] = result.ranking.names;
  if (!first) {
    return <div className="message">
      <h2>No matches in this list</h2>
      <p>The model still predicts letters. Its predictions aren’t limited to the names it saw in training.</p>
      <button className="text-button" onClick={invent}>Invent an ending →</button>
    </div>;
  }
  const second = alternatives.includes(comparison) ? comparison : alternatives[0];
  const winner = model.score(prefix, first, mask);
  const other = second ? model.score(prefix, second, mask) : undefined;
  return (
    <div className="lesson">
      <div className="explanation">
        <h2>{other ? `${title(first)} ranks first` : title(first)}</h2>
        <p>{explain(prefix, winner, other)}</p>
        <p>We score {alternatives.length === 0 ? 'the matching name' : `all ${result.ranking.names.length} matches`} by multiplying the chances of each remaining character and <b>Stop</b>. These are exact ending probabilities, not shares of the list.</p>
        {other && <label className="select-label">Compare with
          <select value={second} onChange={event => setComparison(event.target.value)}>
            {alternatives.map(name => <option key={name} value={name}>{title(name)}</option>)}
          </select>
        </label>}
      </div>
      <div className="journeys">
        <Journey route={winner} prefix={prefix} follow={follow} letters={letters} />
        {other && <Journey route={other} prefix={prefix} follow={follow} letters={letters} />}
        <p className="hint">Each route keeps the color of its first branch. Choose a stop to move the model there.</p>
      </div>
    </div>
  );
}

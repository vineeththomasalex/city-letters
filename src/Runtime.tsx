import { useEffect, useRef, useState } from 'react';
import { createModelWorker, finalPass } from './data.ts';
import { boundary, contextSize, headCount, type CityModel } from './model.ts';
import type { Benchmark, Ranking } from './rank.worker.ts';

// The experimental Compute Pressure API isn't part of TypeScript's DOM library.
const levels = { nominal: 'Nominal', fair: 'Fair', serious: 'Serious', critical: 'Critical' };
declare class PressureObserver {
  constructor(callback: (records: { state: keyof typeof levels }[]) => void);
  observe(source: 'cpu', options: { sampleInterval: number }): Promise<void>;
  disconnect(): void;
}

function useCpuPressure() {
  const available = window.isSecureContext && typeof PressureObserver === 'function';
  const [pressure, setPressure] = useState('No reading yet');
  useEffect(() => {
    if (!available) return;
    let active = true;
    let observer: PressureObserver | undefined;
    async function observe() {
      observer = new PressureObserver(records => {
        const latest = records.at(-1);
        if (active && latest) setPressure(levels[latest.state]);
      });
      await observer.observe('cpu', { sampleInterval: 1000 });
    }
    observe().catch((error: unknown) => {
      if (!active) return;
      if (error instanceof DOMException && error.name === 'NotAllowedError') setPressure('Blocked by policy');
      else if (error instanceof DOMException && error.name === 'NotSupportedError') setPressure('Not supported');
      else setPressure(error instanceof Error ? `Unavailable: ${error.message}` : 'Observation failed');
    });
    return () => {
      active = false;
      observer?.disconnect();
    };
  }, [available]);
  return available ? pressure : 'Not supported';
}

const number = new Intl.NumberFormat('en-US', { maximumSignificantDigits: 3 });
const count = new Intl.NumberFormat('en-US');
const repetitions = 1000;

function duration(ms: number) {
  if (ms === 0) return 'Below timer resolution';
  return ms < 1 ? `${number.format(ms * 1000)} µs` : `${number.format(ms)} ms`;
}

type Input = { model: CityModel; prefix: string; mask: number };

function SpeedTest({ model, prefix, mask }: Input) {
  const [result, setResult] = useState<number | 'running' | Error | null>(null);
  const task = useRef<Worker | null>(null);
  useEffect(() => () => task.current?.terminate(), []);

  function measure() {
    setResult('running');
    try {
      const worker = createModelWorker();
      task.current = worker;
      worker.onmessage = ({ data }: MessageEvent<number>) => {
        worker.terminate();
        setResult(data);
      };
      worker.onerror = event => {
        worker.terminate();
        setResult(new Error(event.message || 'The speed test worker stopped.'));
      };
      worker.postMessage({ prefix, mask, repetitions, weights: model.snapshot() } satisfies Benchmark);
    } catch (error) {
      task.current?.terminate();
      setResult(error instanceof Error ? error : new Error('Could not start the speed test.'));
    }
  }

  return (
    <div className="speed-test">
      <button className="secondary" disabled={result === 'running'} onClick={measure}>
        {result === 'running' ? 'Measuring…' : 'Run speed test'}
      </button>
      <div role="status">
        {result instanceof Error && <p className="error">{result.message}</p>}
        {result === 0 && <p>The full batch was below timer resolution. No rate available.</p>}
        {typeof result === 'number' && result > 0 && <>
          <p><strong>{count.format(Math.round(repetitions * 1000 / result))}</strong> predictions/s</p>
          <p>{duration(result / repetitions)} average · {duration(result)} total</p>
        </>}
      </div>
      <p className="hint">A background worker warms up, then repeats this prediction {count.format(repetitions)} times. Predictions/s measures how often it can score the same input, not how fast it writes a name.</p>
    </div>
  );
}

type Props = Input & {
  pass: number;
  elapsed: number;
  rankingActive: boolean;
  ranking?: Ranking;
  rankingError?: string;
  close: () => void;
};

export function Runtime({ model, prefix, mask, pass, elapsed, rankingActive, ranking, rankingError, close }: Props) {
  const pressure = useCpuPressure();
  const panel = useRef<HTMLElement>(null);
  const context = (boundary + prefix).slice(-contextSize);
  const heads = Array.from({ length: headCount }, (_, i) => mask & (1 << i)).filter(Boolean).length;
  const bytes = model.parameterCount * Float32Array.BYTES_PER_ELEMENT;

  useEffect(() => {
    panel.current?.focus({ preventScroll: true });
    if (!window.matchMedia('(min-width: 1280px)').matches) panel.current?.scrollIntoView({ block: 'start' });
  }, []);

  let workerTime = 'Idle';
  if (rankingActive) {
    if (rankingError) workerTime = 'Ranking failed';
    else if (!ranking) workerTime = 'Scoring…';
    else workerTime = ranking.names.length ? duration(ranking.elapsed) : 'No matches';
  }

  return (
    <aside className="runtime" id="runtime" ref={panel} aria-labelledby="runtime-title" tabIndex={-1}
      onKeyDown={event => { if (event.key === 'Escape') close(); }}>
      <div className="runtime-header">
        <h2 id="runtime-title">Model runtime</h2>
        <button className="quiet" aria-label="Close runtime" onClick={close}>×</button>
      </div>
      <p>Local JavaScript · CPU</p>
      <div className="runtime-sections">
        <section>
          <h3>This device</h3>
          <dl>
            <dt>CPU pressure</dt><dd className="pressure" data-level={pressure}>{pressure}</dd>
            <dt>Logical processors</dt><dd>{navigator.hardwareConcurrency || 'Not reported'}</dd>
          </dl>
          <p className="hint">CPU pressure describes demand across the device, including other apps. It isn’t the percentage of CPU used by this model.</p>
          <details>
            <summary>What do the CPU readings mean?</summary>
            <p className="hint"><b>Nominal</b> means normal conditions. <b>Fair</b> means slightly elevated demand. At <b>Serious</b> or <b>Critical</b>, the device may slow down to cool off.</p>
            <p className="hint">Some browsers only send readings to a focused tab. Missing or blocked readings don’t mean zero load. Predictions still work.</p>
            <p className="hint"><b>Logical processors</b> is the number the browser reports as available, not the number this model is using.</p>
          </details>
        </section>
        <section>
          <h3>Elapsed time</h3>
          <dl>
            <dt>Last prediction</dt><dd>{duration(elapsed)}</dd>
            <dt>Name ranking</dt><dd>{workerTime}</dd>
          </dl>
          <p className="hint">The main thread scores the next character once. {ranking?.names.length
            ? `The ranking worker scored ${count.format(ranking.steps)} tokens and sorted ${count.format(ranking.names.length)} matches.`
            : 'Ranking runs in the background when you enter a prefix in Whole names.'}</p>
          <details>
            <summary>How are these times measured?</summary>
            <p className="hint">These are clock times, not CPU usage. One millisecond (ms) is 1,000 microseconds (µs). A prediction can finish before the browser’s timer ticks. The speed test averages many predictions to measure short calls.</p>
            <p className="hint">Ranking includes scoring every remaining letter and Stop, then sorting the names. It excludes worker startup, message delivery and drawing the page. Compare <b>S</b> with <b>San</b>: a longer prefix usually leaves fewer matches.</p>
          </details>
          <SpeedTest key={`${pass}:${mask}:${prefix}`} model={model} prefix={prefix} mask={mask} />
        </section>
        <section>
          <h3>Current input</h3>
          <div className="context-strip" role="group" aria-label="Tokens in the model window">
            {Array.from(context, (token, i) => <span key={i}>
              {token === boundary ? 'Start' : token === ' ' ? 'Space' : token}
            </span>)}
          </div>
          <dl>
            <dt>Context</dt><dd>{context.length} / {contextSize} tokens</dd>
            <dt>Heads contributing</dt><dd>{heads} / {headCount}</dd>
            <dt>Training pass</dt><dd>{pass} / {finalPass}</dd>
          </dl>
          <p className="hint">Context is the last {contextSize} tokens the model can see, including Start when it fits. Each enabled attention head uses this window to adjust the next-letter scores.</p>
        </section>
        <section>
          <h3>Weight storage</h3>
          <dl>
            <dt>Parameters</dt><dd>{count.format(model.parameterCount)}</dd>
            <dt>One checkpoint</dt><dd>{count.format(bytes)} B</dd>
            <dt>All {finalPass + 1} checkpoints</dt><dd>{count.format(bytes * (finalPass + 1))} B</dd>
          </dl>
          <p className="hint">A checkpoint saves every parameter as a four-byte number. Pass 0 starts random. The slider loads saved weights without retraining. These sizes exclude the rest of the tab’s memory.</p>
        </section>
      </div>
    </aside>
  );
}

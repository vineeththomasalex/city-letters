import { useEffect, useMemo, useRef, useState } from 'react';
import { finalPass, known, names } from './data.ts';
import { label, percent, title } from './display.ts';
import { allHeads, alphabet, boundary, contextSize, fold, nameLimit, type CityModel, type Step } from './model.ts';
import { Places, useRanking } from './Places.tsx';
import { Attention, Invent, Training } from './Experiments.tsx';
import { Runtime } from './Runtime.tsx';

const lessons = ['Whole names', 'Attention', 'Training', 'Invent names'];
const examples = ['Lon', 'Con', 'Port', 'San'];
const icons = {
  reset: 'M4 10a8 8 0 1 1 2 8M4 4v6h6',
  undo: 'm9 4-6 6 6 6M4 10h11a6 6 0 0 1 6 6v3',
  play: 'M6 4v16l13-8z',
  pause: 'M8 5v14m8-14v14',
  plus: 'M5 12h14m-7-7v14',
  dice: 'M7 3h10q4 0 4 4v10q0 4-4 4H7q-4 0-4-4V7q0-4 4-4ZM8 8h.2M12 12h.2M16 16h.2',
  guide: 'M12 6c-3-2-6-2-10-1v14c4-1 7-1 10 1 3-2 6-2 10-1V5c-4-1-7-1-10 1v14',
  runtime: 'M2 12h5l3-8 4 16 3-8h5',
};

function Icon({ name }: { name: keyof typeof icons }) {
  return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={icons[name]} /></svg>;
}

function Choice({ item, choose }: { item: Step; choose: (token: string) => void }) {
  return (
    <button className="choice" onClick={() => choose(item.token)}>
      <span>{label(item.token)}</span><span>{percent(item.probability)}</span>
    </button>
  );
}

function Fork({ letters, choose }: { letters: Step[]; choose: (token: string) => void }) {
  const [highlight, setHighlight] = useState<number | null>(null);
  const top = letters.slice(0, 5);
  return (
    <>
      <svg aria-hidden="true" className="fork-lines" viewBox="0 0 180 260" preserveAspectRatio="none">
        {top.map((item, i) => {
          const y = i * 52 + 26;
          return <path key={i} d={`M 0 130 H 18 C 84 130 92 ${y} 158 ${y} H 180`}
            data-rank={i} className={highlight === i ? 'lit' : ''}
            strokeWidth={1.6 + item.probability * 6} vectorEffect="non-scaling-stroke" />;
        })}
        <path className="origin-dot" d="M 0 130 h .01" strokeLinecap="round" strokeWidth="9" vectorEffect="non-scaling-stroke" />
      </svg>
      <div className="choices" aria-label="Five most likely next tokens" role="group">
        {top.map(({ token, probability }, i) => (
          <button key={i} className="branch" data-rank={i} type="button"
            aria-label={`Choose ${label(token)}, ${percent(probability)}`}
            onFocus={() => setHighlight(i)} onBlur={() => setHighlight(null)}
            onPointerEnter={() => setHighlight(i)} onPointerLeave={() => setHighlight(null)}
            onClick={() => choose(token)}>
            <span className={`station${label(token).length > 1 ? ' special' : ''}`}>{label(token)}</span>
            <span className="track"><span style={{ transform: `scaleX(${probability})` }} /></span>
            <span className="chance">{percent(probability)}</span><Icon name="plus" />
          </button>
        ))}
      </div>
    </>
  );
}

export function App({ run }: { run: CityModel[] }) {
  const [text, setText] = useState('Lon');
  const [error, setError] = useState('');
  const [stopped, setStopped] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [lesson, setLesson] = useState(0);
  const [pass, setPass] = useState(finalPass);
  const [playing, setPlaying] = useState(false);
  const [mask, setMask] = useState(allHeads);
  const [runtimeOpen, setRuntimeOpen] = useState(false);
  const runtimeToggle = useRef<HTMLButtonElement>(null);
  const guide = useRef<HTMLDetailsElement>(null);
  const start = useRef<HTMLInputElement>(null);
  const model = run[pass];
  const prefix = fold(text);
  const { prediction, elapsed } = useMemo(() => {
    const before = performance.now();
    const prediction = model.predict(prefix, mask);
    return { prediction, elapsed: performance.now() - before };
  }, [model, prefix, mask]);
  const result = useRanking({ prefix, mask, model }, lesson === 0);
  const [best] = prediction.letters;
  const layout = runtimeOpen ? 'wrap with-runtime' : 'wrap';

  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => {
      setPass(pass + 1);
      if (pass + 1 === finalPass) setPlaying(false);
    }, 850);
    return () => window.clearTimeout(timer);
  }, [pass, playing]);

  function edit(next: string, done = false) {
    if (!/^[a-z ]*$/.test(fold(next))) {
      setError('Use letters A–Z and spaces. Accents are read as plain letters.');
      return;
    }
    if (next.length > nameLimit) {
      setError(`This playground fits ${nameLimit} characters. Undo a letter to continue.`);
      return;
    }
    setText(next);
    setStopped(done);
    setError('');
  }

  function choose(token: string) {
    if (token === boundary) edit(text, true);
    else edit(text + (text && !text.endsWith(' ') ? token : token.toUpperCase()));
    setExpanded(false);
  }

  function follow(name: string, done = false) {
    edit(title(name), done);
    setExpanded(false);
    start.current?.focus();
  }

  function reset() {
    edit('Lon');
    setPass(finalPass);
    setPlaying(false);
    setMask(allHeads);
    setExpanded(false);
    setLesson(0);
  }

  function sampleLetter() {
    let pick = Math.random();
    for (const item of prediction.letters) {
      pick -= item.probability;
      if (pick < 0) return choose(item.token);
    }
    choose(prediction.letters[prediction.letters.length - 1].token);
  }

  const count = names.length.toLocaleString('en-US');
  return (
    <>
      <a className="skip" href="#name">Skip to the model</a>
      <header>
        <div className={`${layout} header-inner`}>
          <div className="brand"><img src={`${import.meta.env.BASE_URL}route.svg`} width="36" height="36" alt="" />City Letters</div>
          <div className="tools">
            <button ref={runtimeToggle} className="quiet" aria-expanded={runtimeOpen} aria-controls={runtimeOpen ? 'runtime' : undefined}
              onClick={() => setRuntimeOpen(!runtimeOpen)}><Icon name="runtime" /> Runtime</button>
            <button className="quiet" onClick={() => {
              if (guide.current) {
                guide.current.open = true;
                guide.current.querySelector('summary')?.focus();
                guide.current.scrollIntoView({ block: 'start' });
              }
            }}><Icon name="guide" /> Guide</button>
            <button className="quiet" onClick={reset}><Icon name="reset" /> Reset</button>
          </div>
        </div>
      </header>
      <main className={layout}>
        <div className="intro">
          <div>
            <h1>What comes next?</h1>
            <p>Trained on {count} place names, this model predicts one character at a time. Type a few letters or follow a branch.</p>
          </div>
          <div className="timeline">
            <label htmlFor="pass">Training pass <output>{pass} / {finalPass}</output></label>
            <div>
              <button className="replay" aria-label={playing ? 'Pause training replay' : 'Replay training'}
                title={playing ? 'Pause' : 'Replay the saved training passes'}
                onClick={() => { if (pass === finalPass) setPass(0); setPlaying(!playing); }}>
                <Icon name={playing ? 'pause' : 'play'} />
              </button>
              <input id="pass" type="range" aria-label="Training pass" min="0" max={finalPass} value={pass}
                onChange={event => { setPlaying(false); setPass(event.target.valueAsNumber); }} />
            </div>
            <div className="scale"><span>Random</span><span>Trained</span></div>
          </div>
        </div>

        <div className="playground">
          <div className="fan">
            <div className="origin">
              <label htmlFor="name">Your starting letters</label>
              <input id="name" ref={start} value={text} autoComplete="off" spellCheck={false}
                data-length={text.length > 10 ? 'long' : text.length > 5 ? 'medium' : 'short'}
                placeholder="Type…" aria-describedby="input-feedback"
                onChange={event => edit(event.target.value)}
                onKeyDown={event => {
                  if (event.key === 'Enter' && !event.nativeEvent.isComposing && !stopped) choose(best.token);
                }} />
              <div className="edit-tools">
                <button className="quiet" disabled={!text && !stopped}
                  onClick={() => edit(stopped ? text : text.slice(0, -1))}><Icon name="undo" /> Undo</button>
                {!stopped && <button className="primary" onClick={sampleLetter}><Icon name="dice" /> Sample one</button>}
              </div>
            </div>
            {stopped ? (
              <div className="stopped" role="status">
                <h2>Stop ends the name.</h2>
                <p>{!text ? 'The model can stop before the first letter.' :
                  known.has(prefix) ? 'This spelling is in the training list.' : 'This spelling is not in the training list.'}</p>
                <button className="primary" onClick={() => edit(text)}>Keep exploring</button>
              </div>
            ) : <Fork letters={prediction.letters} choose={choose} />}
          </div>
          <div id="input-feedback" role="status" className={error ? 'error' : 'feedback'}>
            {error || (prefix !== text.toLowerCase() ? `The model reads “${prefix}”. ` : '')}
            {!error && prefix.length > contextSize && `Only the last ${contextSize} characters are visible to this model.`}
          </div>
          <div className="examples">
            <div>Try {examples.map(example => <button key={example} className="text-button"
              onClick={() => edit(example)}>{example}</button>)}</div>
            {!stopped && <button className="text-button" aria-expanded={expanded} aria-controls="alphabet"
              onClick={() => setExpanded(!expanded)}>{expanded ? 'Hide all choices' : `All ${alphabet.length} choices`} {expanded ? '−' : '+'}</button>}
          </div>
          <div className="alphabet" id="alphabet" hidden={!expanded || stopped}>
            {prediction.letters.map(item => <Choice key={item.token} item={item} choose={choose} />)}
          </div>
          {mask !== allHeads && <div className="muted-heads">
            Some attention heads are off. <button className="text-button" onClick={() => setMask(allHeads)}>Restore all heads</button>
          </div>}
          <div className="sr-only" aria-live="polite">{!playing && !stopped &&
            `After ${text || 'start'}, the leading choice is ${label(best.token)}, ${percent(best.probability)}.`}</div>
        </div>

        {runtimeOpen && <Runtime model={model} prefix={prefix} mask={mask} pass={pass} elapsed={elapsed}
          ranking={result?.ranking} rankingError={result?.error} rankingActive={lesson === 0 && !!prefix}
          close={() => { setRuntimeOpen(false); runtimeToggle.current?.focus(); }} />}

        <nav className="lessons" aria-label="Experiments">
          {lessons.map((name, i) => <button key={name} aria-pressed={lesson === i} aria-controls="experiment"
            onClick={() => setLesson(i)}>{name}</button>)}
        </nav>
        <section id="experiment" aria-label={lessons[lesson]}>
          {lesson === 0 && <Places prefix={prefix} model={model} mask={mask} result={result} letters={prediction.letters}
            follow={follow} invent={() => setLesson(3)} />}
          {lesson === 1 && <Attention prediction={prediction} mask={mask} setMask={setMask} />}
          {lesson === 2 && <Training run={run} prefix={prefix} mask={mask} pass={pass}
            goTo={value => { setPlaying(false); setPass(value); }} />}
          {lesson === 3 && <Invent key={`${prefix}:${pass}:${mask}`} prefix={prefix} model={model} mask={mask} follow={follow} />}
        </section>
        <details className="guide" ref={guide}>
          <summary>How does this relate to an LLM?</summary>
          <div>
            <section><h3>Predict, append, repeat</h3>
              <p>A language model gives each possible next token a score. Softmax turns those scores into chances that add up to 100%. Pick one, append it, and the input changes. The model has no secret destination.</p>
              <p>Here a token is a letter, a space, or a shared start/stop marker. Chat models often use pieces of words. Press Enter in the input to take the top choice, or use Sample one for a weighted draw.</p></section>
            <section><h3>Small enough to inspect</h3>
              <p>This neural model was trained from scratch. It has {model.parameterCount.toLocaleString('en-US')} learned numbers, three attention heads and a window of {contextSize} tokens. It learns letter patterns, not geography. Full-size transformers add many layers and other operations.</p>
              <p>Try Lon and Con. Then turn off the heads under Attention and compare again. With only the last letter left, both end in n and give identical predictions.</p></section>
            <section><h3>What it learned from</h3>
              <p>Training used {count} distinct spellings from Natural Earth. We folded accents, simplified punctuation and counted each spelling once. It is an incomplete list of towns and cities, not a population ranking.</p>
              <p>Whole names checks the list. Invent names never consults it until after generation. Finding a spelling missing from this dataset does not prove it is new.</p></section>
          </div>
          <p>Open <b>Runtime</b> to see the work behind a prediction. Try <b>S</b>, then <b>San</b>. The model still scores 28 choices for the next token, but fewer whole names need ranking. These calculations run in your browser, not on a server.</p>
          <button className="text-button" onClick={() => start.current?.focus()}>Back to the model ↑</button>
        </details>
      </main>
      <footer className={layout}>
        <span>Runs in your browser. Your input stays here.</span>
        <a href="https://www.naturalearthdata.com/downloads/10m-cultural-vectors/10m-populated-places/">Natural Earth data</a>
        <a href="https://github.com/vineeththomasalex/city-letters">Source on GitHub ↗</a>
      </footer>
    </>
  );
}

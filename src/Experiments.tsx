import { useState } from 'react';
import { finalPass, known, losses, names } from './data.ts';
import { label, percent, signed, title } from './display.ts';
import { allHeads, alphabet, boundary, distribution, sampleLength, type CityModel, type Prediction } from './model.ts';

type AttentionProps = { prediction: Prediction; mask: number; setMask: (mask: number) => void };

export function Attention({ prediction, mask, setMask }: AttentionProps) {
  const [effects, setEffects] = useState(false);
  const [a, b] = prediction.letters.map(item => item.token);
  const { positions, shortcut, margin } = prediction.compare(a, b);
  const last = positions[positions.length - 1].token;
  const shortcutName = last === boundary ? 'Start' : label(last);
  return (
    <div className="lesson">
      <div className="explanation">
        <h2>Why “{label(a)}” over “{label(b)}”?</h2>
        <p>A shortcut scores the next letter using only the last one. Three attention heads adjust those scores by looking across the input. Switch a head off to see what changes.</p>
        <p>{mask === 0
          ? `Only the shortcut from “${shortcutName}” remains. Try Lon and Con: they now give identical predictions.`
          : 'Try turning all three off. Does the model still notice the difference between Lon and Con?'}</p>
        <button className="secondary" onClick={() => setMask(mask ? 0 : allHeads)}>
          {mask ? 'Use last letter only' : 'Enable all heads'}
        </button>
      </div>
      <div className="inside">
        <div className="switcher" role="group" aria-label="Attention view">
          <button aria-pressed={!effects} onClick={() => setEffects(false)}>Attention weights</button>
          <button aria-pressed={effects} onClick={() => setEffects(true)}>Score effects</button>
        </div>
        <div className="table-scroll">
          <table aria-label={effects ? 'Contributions to the score difference' : 'Attention by input token'}>
            <thead><tr><th scope="col">Input</th>
              {positions.map(({ token }, i) => <th scope="col" key={i}>{token === boundary ? 'Start' : label(token)}</th>)}
            </tr></thead>
            <tbody>{prediction.attention.map((head, h) => {
              const active = Boolean(mask & (1 << h));
              return <tr key={h}>
                <th scope="row"><label>
                  <input type="checkbox" checked={active} onChange={() => setMask(mask ^ (1 << h))} /> Head {h + 1}
                </label></th>
                {positions.map(({ contributions }, i) => {
                  const value = effects ? contributions[h] : head[i];
                  const color = value < 0 ? '255 171 152' : '114 222 189';
                  return <td key={i} style={{ backgroundColor: `rgb(${color} / ${active ? 0.05 + Math.min(1, Math.abs(value)) * 0.34 : 0})` }}>
                    {active ? effects ? signed(value) : percent(value) : 'off'}
                  </td>;
                })}
              </tr>;
            })}</tbody>
          </table>
        </div>
        {effects ? <>
          <p className="hint">Positive numbers favor “{label(a)}”; negative ones favor “{label(b)}”. These are score differences, not percentages.</p>
          <p className="math-line">Shortcut {signed(shortcut)} &nbsp; Heads {signed(margin - shortcut)} &nbsp; <b>Lead {signed(margin)}</b></p>
          <p className="hint">Softmax converts all 28 scores into the chances above.</p>
        </> : <p className="hint">Each active row adds to 100% before rounding. A large weight means the head reads that position more, not that it favors a particular output. See Score effects for that.</p>}
      </div>
    </div>
  );
}

type TrainingProps = {
  run: CityModel[]; prefix: string; mask: number; pass: number; goTo: (pass: number) => void;
};

export function Training({ run, prefix, mask, pass, goTo }: TrainingProps) {
  const [choice, setChoice] = useState('');
  const token = choice || run[finalPass].predict(prefix, mask).letters[0].token;
  const series = run.map(model => distribution(model.predict(prefix, mask).logits, 1)[alphabet.indexOf(token)]);
  const peak = Math.max(...series);
  const matches = names.filter(name => name.startsWith(prefix));
  const observed = matches.filter(name => (name[prefix.length] ?? boundary) === token).length;
  return (
    <div className="lesson">
      <div className="explanation">
        <h2>Watch a prediction change</h2>
        <p>For London, the model saw <b>Lon → d</b>. For Longxi, it saw <b>Lon → g</b>. Each prediction error nudged its weights, one batch of examples at a time.</p>
        <p>Choose a bar to load that saved pass. Pass 0 is random. Each later pass covered the entire list again.</p>
        <p className="hint">{pass ? `Mean training loss on pass ${pass}: ${losses[pass - 1].toFixed(3)}. Lower means fewer surprises on the training data, not necessarily better guesses on new names.` : 'No training yet. These probabilities come from random weights.'}</p>
      </div>
      <div>
        <div className="chart-header">
          <label className="select-label">Chance of
            <select value={token} onChange={event => setChoice(event.target.value)}>
              {Array.from(alphabet, t => <option key={t} value={t}>{label(t)}</option>)}
            </select>
          </label>
          <b>{percent(series[pass])}</b>
        </div>
        <div className="bars" role="group" aria-label="Probability by training pass">
          {series.map((chance, i) => (
            <button key={i} aria-pressed={pass === i} onClick={() => goTo(i)}
              aria-label={`Pass ${i}: ${percent(chance)}`} title={`Pass ${i}: ${percent(chance)}`}>
              <span><span style={{ height: `${chance / peak * 100}%` }} /></span>
              {i}
            </button>
          ))}
        </div>
        <p className="hint">Training pass · Same input, different learned weights. The tallest bar is {percent(peak)}.</p>
        <p className="observed">{matches.length
          ? <>In the list, <b>{observed} of {matches.length}</b> matching names have “{label(token)}” next ({percent(observed / matches.length)}). The model learns shared patterns, not just these counts.</>
          : <>No training name begins this way. The model can still use patterns from other names to predict the next letter.</>}</p>
      </div>
    </div>
  );
}

type InventProps = {
  model: CityModel; prefix: string; mask: number; follow: (name: string) => void;
};

function newDraws() {
  return Array.from({ length: 4 }, () => Array.from({ length: sampleLength }, () => Math.random()));
}

export function Invent({ model, prefix, mask, follow }: InventProps) {
  const [temperature, setTemperature] = useState(1);
  const [draws, setDraws] = useState(newDraws);
  const { logits, letters } = model.predict(prefix, mask);
  const top = letters[0].token;
  const peak = distribution(logits, temperature)[alphabet.indexOf(top)];
  return (
    <div className="lesson">
      <div className="explanation">
        <h2>Let chance finish it</h2>
        <p>The model draws a character, adds it and repeats until Stop. Higher temperature gives less likely choices more chances. It changes these samples, not the weights.</p>
        <label className="temperature" htmlFor="temperature">Temperature <output>{temperature.toFixed(1)}</output></label>
        <input id="temperature" type="range" min="0.2" max="2" step="0.1" value={temperature}
          onChange={event => setTemperature(event.target.valueAsNumber)} />
        <div className="scale"><span>Predictable</span><span>Adventurous</span></div>
        <p className="hint">At this temperature the first draw gives “{label(top)}” a {percent(peak)} chance. Drag to reuse the same random draws.</p>
      </div>
      <div className="samples">
        <div className="sample-heading"><h3>Four possible endings</h3>
          <button className="secondary" onClick={() => setDraws(newDraws())}>Draw again</button>
        </div>
        {draws.map((rolls, i) => {
          let j = 0;
          const { name, stopped } = model.sample(prefix, temperature, mask, () => rolls[j++]);
          const display = title(name);
          return (
            <button key={i} className="sample" onClick={() => follow(name)}>
              <span>{display.slice(0, prefix.length)}<b>{display.slice(prefix.length)}</b>{!name && 'Stop'}</span>
              <span>{!stopped ? 'Length limit' : known.has(name) ? 'In training list' : 'Not in list'} ↗</span>
            </button>
          );
        })}
        <p className="hint">Choose a result to explore it. Samples stop after at most {sampleLength} new characters. “Not in list” doesn’t rule out a real place.</p>
      </div>
    </div>
  );
}

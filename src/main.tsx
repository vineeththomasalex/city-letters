import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App.tsx';
import { loadRun } from './data.ts';
import './style.css';

const root = createRoot(document.getElementById('root')!);
loadRun().then(run => {
  root.render(<StrictMode><App run={run} /></StrictMode>);
}, (error: Error) => {
  root.render(
    <main className="wrap load-error" role="alert">
      <h1>The model could not load.</h1>
      <p>{error.message}</p>
      <button className="primary" onClick={() => window.location.reload()}>Try again</button>
    </main>,
  );
});

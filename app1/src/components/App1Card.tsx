import { Suspense, useState } from 'react';
import { registerApp1Remotes } from '../federationRuntime';
import { loadRemoteComponent } from '../loadRemoteComponent';
import './app1-card.css';

registerApp1Remotes();

const RemoteApp2Badge = loadRemoteComponent('app2/App2Badge');

export default function App1Card() {
  const [count, setCount] = useState(1);

  return (
    <section className="app1-card">
      <span className="app1-card__eyebrow">Remote app1</span>
      <h2>app1 exposes a React component</h2>
      <p>
        This remote is also a consumer: it loads a component from `app2`
        through runtime Module Federation registration.
      </p>

      <button
        className="app1-card__button"
        type="button"
        onClick={() => setCount((value) => value + 1)}
      >
        Local counter: {count}
      </button>

      <Suspense fallback={<div className="app1-card__fallback">Loading app2…</div>}>
        <RemoteApp2Badge />
      </Suspense>
    </section>
  );
}

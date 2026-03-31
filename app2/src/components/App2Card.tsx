import './app2-card.css';

export default function App2Card() {
  return (
    <section className="app2-card">
      <span className="app2-card__eyebrow">Remote app2</span>
      <h2>app2 is shared independently</h2>
      <p>
        `host` consumes this component directly, and `app1` consumes the badge
        below from the same remote.
      </p>
      <div className="app2-card__badge-row">
        <span className="app2-card__badge">module federation</span>
        <span className="app2-card__badge">rsbuild</span>
        <span className="app2-card__badge">react component2</span>
      </div>
    </section>
  );
}

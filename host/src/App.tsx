import { Suspense, lazy } from 'react';

const RemoteApp1Card = lazy(() => import('app1/App1Card'));
const RemoteApp2Card = lazy(() => import('app2/App2Card'));

function LoadingCard({ label }: { label: string }) {
  return (
    <div className="panel panel-loading">
      <span className="eyebrow">Loading remote</span>
      <strong>{label}</strong>
    </div>
  );
}

export function App() {
  return (
    <main className="layout">
      <section className="hero panel">
        <span className="eyebrow">Host application</span>
        <h1>Rsbuild + Module Federation 2.0</h1>
        <p>
          `host` dynamically loads `app1` and `app2`. The `app1` remote also
          consumes `app2`, so nested federation stays active in development and
          production builds.
        </p>
      </section>

      <section className="grid">
        <article className="panel">
          <span className="eyebrow">Local host widget</span>
          <h2>Host state stays local</h2>
          <p>
            Edit this host file and Rsbuild will update it with React Refresh.
          </p>
        </article>

        <Suspense fallback={<LoadingCard label="app1/App1Card" />}>
          <RemoteApp1Card />
        </Suspense>

        <Suspense fallback={<LoadingCard label="app2/App2Card" />}>
          <RemoteApp2Card />
        </Suspense>
      </section>
    </main>
  );
}

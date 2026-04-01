import { loadRemote } from '@module-federation/enhanced/runtime';
import {
  Suspense,
  startTransition,
  useEffect,
  useState,
  type ComponentType,
} from 'react';
import { loadRemoteComponent, resolveRemoteComponent } from './loadRemoteComponent';
import { registerHostRemotes } from './federationRuntime';

registerHostRemotes();

const RemoteApp1Card = loadRemoteComponent('app1/App1Card');
const RemoteApp2Card = loadRemoteComponent('app2/App2Card');
const RemoteApp3Card = loadRemoteComponent<
  import('app3/App3Card').App3CardProps
>('app3/App3Card');
const RemoteApp4Card = loadRemoteComponent<
  import('app4/App4Card').App4CardProps
>('app4/App4Card');

type DynamicComponent = ComponentType<Record<string, unknown>>;

function getDynamicProps(id: string): Record<string, unknown> {
  switch (id) {
    case 'app3/App3Card':
      return {
        title: 'Dynamically loaded app3',
        description:
          'This instance was requested from the host input and mounted into the prepared runtime area.',
        tag: 'dynamic-app3',
      };
    case 'app4/App4Card':
      return {
        title: 'Dynamically loaded app4',
        description:
          'This instance was requested from the host input, and app4 will load app3 inside itself.',
        nestedTag: 'dynamic-nested-app3',
      };
    default:
      return {};
  }
}

function LoadingCard({ label }: { label: string }) {
  return (
    <div className="panel panel-loading">
      <span className="eyebrow">Loading remote</span>
      <strong>{label}</strong>
    </div>
  );
}

function DynamicLoaderPanel() {
  const [inputValue, setInputValue] = useState('app3/App3Card');
  const [requestedRemote, setRequestedRemote] = useState('app3/App3Card');
  const [LoadedComponent, setLoadedComponent] = useState<DynamicComponent | null>(
    null,
  );
  const [status, setStatus] = useState<'idle' | 'loading' | 'ready' | 'error'>(
    'idle',
  );
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    async function run() {
      setStatus('loading');
      setErrorMessage(null);
      setLoadedComponent(null);

      try {
        const module = await loadRemote(requestedRemote);
        const component = resolveRemoteComponent<Record<string, unknown>>(module);

        if (!active) {
          return;
        }

        startTransition(() => {
          setLoadedComponent(() => component);
          setStatus('ready');
        });
      } catch (error) {
        if (!active) {
          return;
        }

        const message =
          error instanceof Error ? error.message : 'Unknown runtime loading error';

        setStatus('error');
        setErrorMessage(message);
      }
    }

    void run();

    return () => {
      active = false;
    };
  }, [requestedRemote]);

  const dynamicProps = getDynamicProps(requestedRemote);

  return (
    <article className="panel dynamic-panel">
      <span className="eyebrow">Runtime loadRemote zone</span>
      <h2>Load a component by name</h2>
      <p>
        Enter a federated component id like `app3/App3Card`, `app4/App4Card`,
        `app1/App1Card` or `app2/App2Card`.
      </p>

      <div className="dynamic-panel__controls">
        <input
          className="dynamic-panel__input"
          type="text"
          value={inputValue}
          onChange={(event) => setInputValue(event.target.value)}
          placeholder="app3/App3Card"
        />

        <button
          className="dynamic-panel__button"
          type="button"
          onClick={() => {
            const value = inputValue.trim();

            if (!value) {
              return;
            }

            setRequestedRemote(value);
          }}
        >
          Load component
        </button>
      </div>

      <div className="dynamic-panel__hint">
        Current request: <code>{requestedRemote}</code>
      </div>

      <div className="dynamic-panel__stage">
        {status === 'loading' ? (
          <div className="dynamic-panel__status">Loading runtime component…</div>
        ) : null}

        {status === 'error' ? (
          <div className="dynamic-panel__error">
            Failed to load <code>{requestedRemote}</code>: {errorMessage}
          </div>
        ) : null}

        {status === 'ready' && LoadedComponent ? (
          <LoadedComponent {...dynamicProps} />
        ) : null}
      </div>
    </article>
  );
}

export function App() {
  return (
    <main className="layout">
      <section className="hero panel">
        <span className="eyebrow">Host application</span>
        <h1>Rsbuild + Module Federation 2.0</h1>
        <p>
          `host` dynamically loads all remotes through runtime registration. The
          `app1` remote also consumes `app2`, so nested federation stays active
          in development and production builds.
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

        <DynamicLoaderPanel />

        <Suspense fallback={<LoadingCard label="app1/App1Card" />}>
          <RemoteApp1Card />
        </Suspense>

        <Suspense fallback={<LoadingCard label="app2/App2Card" />}>
          <RemoteApp2Card />
        </Suspense>

        <Suspense fallback={<LoadingCard label="loadRemote(app3/App3Card)" />}>
          <RemoteApp3Card
            title="Host -> app3 through loadRemote"
            description="The host loads app3 with the runtime API and passes test props into the remote React component."
            tag="host-props"
          />
        </Suspense>

        <Suspense fallback={<LoadingCard label="loadRemote(app4/App4Card)" />}>
          <RemoteApp4Card
            title="Host -> app4 through loadRemote"
            description="app4 is also loaded by the host with loadRemote and then loads app3 again inside app4."
            nestedTag="nested-props-from-app4"
          />
        </Suspense>
      </section>
    </main>
  );
}

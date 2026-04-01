import { Suspense } from 'react';
import { registerApp4Remotes } from '../federationRuntime';
import { loadRemoteComponent } from './loadRemoteComponent';
import './app4-card.css';

export interface App4CardProps {
  title: string;
  description: string;
  nestedTag: string;
}

const RemoteApp3Card = loadRemoteComponent<
  import('app3/App3Card').App3CardProps
>('app3/App3Card');

registerApp4Remotes();

export default function App4Card({
  title,
  description,
  nestedTag,
}: App4CardProps) {
  return (
    <section className="app4-card">
      <span className="app4-card__eyebrow">Remote app4 via loadRemote</span>
      <h3>{title}</h3>
      <p>{description}</p>

      <div className="app4-card__nested">
        <span className="app4-card__nested-label">
          app4 loads app3 internally through loadRemote
        </span>

        <Suspense fallback={<div className="app4-card__fallback">Loading app3…</div>}>
          <RemoteApp3Card
            title="Nested app3 inside app4"
            description="This component is loaded at runtime by app4 and receives its own test props."
            tag={nestedTag}
          />
        </Suspense>
      </div>
    </section>
  );
}

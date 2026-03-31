import './app3-card.css';

export interface App3CardProps {
  title: string;
  description: string;
  tag: string;
}

export default function App3Card({ title, description, tag }: App3CardProps) {
  return (
    <section className="app3-card">
      <span className="app3-card__eyebrow">Remote app3 via loadRemote</span>
      <h3>{title}</h3>
      <p>{description}</p>
      <span className="app3-card__tag">{tag}</span>
    </section>
  );
}

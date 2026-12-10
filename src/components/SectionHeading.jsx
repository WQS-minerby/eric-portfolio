export default function SectionHeading({ kicker, title, accent, lead, center }) {
  return (
    <header className={`sec-head reveal${center ? ' center' : ''}`}>
      {kicker && <p className="kicker">{kicker}</p>}
      <h2>
        {title} {accent && <span className="gold">{accent}</span>}
      </h2>
      {lead && <p className="lead">{lead}</p>}
    </header>
  );
}

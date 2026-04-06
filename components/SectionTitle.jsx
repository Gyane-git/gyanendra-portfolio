export default function SectionTitle({ eyebrow, title, description, className = "" }) {
  return (
    <div className={className}>
      {eyebrow ? <p className="kicker">{eyebrow}</p> : null}
      <h2 className="title text-2xl md:text-4xl mt-2">{title}</h2>
      {description ? <p className="muted mt-3 max-w-2xl leading-relaxed">{description}</p> : null}
    </div>
  );
}

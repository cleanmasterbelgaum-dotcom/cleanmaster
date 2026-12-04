export default function SectionHeading({ eyebrow, title, text, id, center = true }) {
  return (
    <div className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
      <h2 id={id} className="h2">
        {title}
      </h2>
      {text ? <p className="lead">{text}</p> : null}
    </div>
  );
}

export default function SectionHeading({ eyebrow, title, description, align = "center" }) {
  const alignClass = align === "left" ? "text-left items-start" : "text-center items-center";

  return (
    <div className={`flex flex-col gap-3 ${alignClass}`}>
      {eyebrow ? (
        <span className="text-sm font-semibold uppercase tracking-widest text-ember-500">
          {eyebrow}
        </span>
      ) : null}
      <h2 className="font-heading text-3xl font-bold text-white sm:text-4xl">{title}</h2>
      {description ? (
        <p className="max-w-2xl text-base text-slate-300 sm:text-lg">{description}</p>
      ) : null}
    </div>
  );
}

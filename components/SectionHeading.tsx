export function SectionHeading({
  eyebrow,
  title,
  children,
  light = false,
}: {
  eyebrow: string;
  title: string;
  children?: React.ReactNode;
  light?: boolean;
}) {
  return (
    <div className="max-w-2xl">
      <p className={`eyebrow ${light ? "!text-brand-200" : ""}`}>{eyebrow}</p>
      <h2 className="h-section">{title}</h2>
      {children && <p className={`mt-5 text-lg leading-relaxed ${light ? "text-white/80" : "text-muted"}`}>{children}</p>}
    </div>
  );
}

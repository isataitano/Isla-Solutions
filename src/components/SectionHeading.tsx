export default function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "left",
  light = false,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  align?: "left" | "center";
  light?: boolean;
}) {
  const center = align === "center";
  return (
    <div className={`${center ? "mx-auto text-center" : ""} max-w-3xl`}>
      {eyebrow && <p className={light ? "eyebrow-light" : "eyebrow"}>{eyebrow}</p>}
      <span className={`gold-rule mt-5 ${center ? "mx-auto" : ""}`} aria-hidden />
      <h2 className={`h2 mt-6 ${light ? "text-ivory" : ""}`}>{title}</h2>
      {intro && (
        <p className={`mt-6 text-lg leading-relaxed ${light ? "text-ivory/75" : "text-ink/75"}`}>{intro}</p>
      )}
    </div>
  );
}

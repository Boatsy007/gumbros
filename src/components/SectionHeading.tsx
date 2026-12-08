export function SectionHeading({
  id,
  eyebrow,
  title,
  intro,
  tone = "light",
  className = "",
}: {
  id: string;
  eyebrow?: string;
  title: string;
  intro?: string;
  tone?: "light" | "dark";
  className?: string;
}) {
  const dark = tone === "dark";
  return (
    <div className={`reveal max-w-3xl ${className}`}>
      {eyebrow && <p className={`eyebrow mb-5 ${dark ? "text-gum-light" : "text-gum"}`}>{eyebrow}</p>}
      <h2 id={id} className={`text-headline font-extrabold text-balance [font-stretch:92%] ${dark ? "text-cream" : "text-charcoal"}`}>
        {title}
      </h2>
      {intro && <p className={`mt-6 max-w-xl text-lg leading-relaxed sm:text-xl ${dark ? "text-cream/75" : "text-stone"}`}>{intro}</p>}
    </div>
  );
}

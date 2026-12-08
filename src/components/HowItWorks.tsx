import { SectionHeading } from "./SectionHeading";

const steps = ["Pick 1, 2 or 3 cubic metres.", "Choose one-off or monthly, and pay securely online.", "We deliver it free, right to your place."];

export function HowItWorks() {
  return (
    <section id="how-it-works" aria-labelledby="how-heading" className="section-y">
      <div className="container-x">
        <SectionHeading id="how-heading" eyebrow="How it works" title="Good wood without the hard work." />
        <ol className="mt-10 grid gap-8 sm:mt-14 md:grid-cols-3 md:gap-10">
          {steps.map((step, i) => (
            <li key={step} className="reveal border-t-2 border-charcoal pt-8">
              <span className="block text-6xl font-extrabold tracking-tight text-ember tabular-nums [font-stretch:92%] sm:text-7xl" aria-hidden>
                {i + 1}
              </span>
              <span className="mt-4 block text-2xl font-bold tracking-tight sm:text-3xl">
                <span className="sr-only">Step {i + 1}: </span>
                {step}
              </span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

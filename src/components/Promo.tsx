import { Photo } from "./Photo";

export function Promo() {
  return (
    <section aria-label="Gippsland Firewood campaign" className="bg-charcoal">
      <figure className="reveal">
        <div className="relative mx-auto aspect-[1672/941] w-full max-w-[120rem]">
          <Photo
            tone="dark"
            src="/images/light-my-fire.jpg"
            alt="Come on baby, light my fire: the same bearded bloke, wearing a nappy and a tiara, grins over his shoulder while lighting a wood heater."
            quality={85}
            sizes="(min-width: 1920px) 1920px, 100vw"
            className="object-cover"
          />
        </div>
        <figcaption className="container-x py-8 text-sm text-cream/60 sm:py-10">
          Dignity optional. Good wood included.
        </figcaption>
      </figure>
    </section>
  );
}

import Image from "next/image";
import Link from "next/link";
import { business } from "@/config/business";
import { assetExists } from "@/lib/assets";

const LOGO = "/images/logo-gippsland.png";

/** The supplied Gippsland Firewood logo (public/images/logo-gippsland.png, ~1.64:1). Text fallback on previews only. */
export function Logo({ className = "h-12 w-24", priority = false }: { className?: string; priority?: boolean }) {
  return (
    <Link href="/" aria-label={`${business.name} home`} className={`relative flex shrink-0 items-center ${className}`}>
      {assetExists(LOGO) ? (
        <Image src={LOGO} alt={business.name} fill priority={priority} sizes="(min-width: 1024px) 132px, 92px" className="object-contain" />
      ) : (
        <span className="text-[0.95rem] leading-none font-extrabold tracking-tight">
          GIPPSLAND<span className="mt-1 block text-[0.6rem] tracking-[0.3em] text-ember">FIREWOOD</span>
        </span>
      )}
    </Link>
  );
}

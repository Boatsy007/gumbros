import Image from "next/image";
import Link from "next/link";
import { business } from "@/config/business";

/** The supplied Gumbros logo. Source file: public/images/logo.png (2:1). */
export function Logo({ className = "h-12 w-24", priority = false }: { className?: string; priority?: boolean }) {
  return (
    <Link href="/" aria-label={`${business.name} home`} className={`relative block shrink-0 ${className}`}>
      <Image
        src="/images/logo.png"
        alt={business.name}
        fill
        priority={priority}
        sizes="(min-width: 1024px) 128px, 96px"
        className="object-contain"
      />
    </Link>
  );
}

import Link from "next/link";
import { formatPrice, lowestPrice } from "@/config/business";
import { orderHref } from "@/config/site";

/** Always-visible order bar on phones. */
export function MobileBookBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-charcoal/10 bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md lg:hidden">
      <div className="container-x flex items-center justify-between gap-4 py-3">
        <p className="text-sm leading-tight text-stone">
          Red gum, free delivery
          <span className="block font-bold text-charcoal">1 m³ from {formatPrice(lowestPrice)}</span>
        </p>
        <Link href={orderHref()} className="btn-primary min-h-12 px-7">
          Order now
        </Link>
      </div>
    </div>
  );
}

import Link from "next/link";
import { formatPrice, lowestWeeklyPrice } from "@/config/business";
import { orderHref } from "@/config/site";

/** Always-visible booking bar on phones. */
export function MobileBookBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-charcoal/10 bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md lg:hidden">
      <div className="container-x flex items-center justify-between gap-4 py-3">
        <p className="text-sm leading-tight text-stone">
          Red gum delivered
          <span className="block font-bold text-charcoal">from {formatPrice(lowestWeeklyPrice)}/week</span>
        </p>
        <Link href={orderHref()} className="btn-primary min-h-12 px-7">
          Book now
        </Link>
      </div>
    </div>
  );
}

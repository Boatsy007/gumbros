import Link from "next/link";
import { UserRound } from "lucide-react";
import { nav, orderHref, routes } from "@/config/site";
import { season } from "@/config/business";
import { Logo } from "./Logo";
import { MobileMenu } from "./MobileMenu";

export function Header() {
  return (
    <>
    <div className="bg-charcoal text-cream">
      <p className="container-x flex min-h-10 items-center justify-center gap-x-2 py-2 text-center text-[0.8125rem] font-semibold sm:text-sm">
        <span>
          <span className="text-ember">{season.name} sign-ups open.</span> Guaranteed delivery from {season.firstDeliveries}
          <span className="hidden sm:inline">. Limited spots per delivery run</span>.
        </span>
        <Link href={orderHref()} className="shrink-0 underline underline-offset-4 hover:text-white">Sign up</Link>
      </p>
    </div>
    <header className="sticky top-0 z-50 border-b border-charcoal/[0.06] bg-white/90 backdrop-blur-md supports-[backdrop-filter]:bg-white/80">
      <div className="container-x flex h-[4.5rem] items-center justify-between gap-6 lg:h-20">
        <Logo priority className="h-14 w-[5.75rem] lg:h-16 lg:w-[6.6rem]" />

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-8 text-[0.9375rem] font-medium text-ink">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="transition-colors hover:text-ember">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2 sm:gap-5">
          <Link
            href={routes.account}
            className="hidden items-center gap-2 text-[0.9375rem] font-medium text-ink transition-colors hover:text-ember lg:inline-flex"
          >
            <UserRound className="size-[18px]" aria-hidden />
            Account
          </Link>
          <Link href={orderHref()} className="btn-primary min-h-11 px-5 text-sm sm:px-6">
            Sign up now
          </Link>
          <MobileMenu />
        </div>
      </div>
    </header>
    </>
  );
}

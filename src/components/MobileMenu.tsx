"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { nav, routes } from "@/config/site";

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const [mounted, setMounted] = useState(false);
  const [top, setTop] = useState(72);

  // eslint-disable-next-line react-hooks/set-state-in-effect -- portal target exists only after mount
  useEffect(() => setMounted(true), []);
  // Close whenever the route changes (including hash links on the same page).
  // eslint-disable-next-line react-hooks/set-state-in-effect -- sync menu with navigation
  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    setTop(Math.max(0, buttonRef.current?.closest("header")?.getBoundingClientRect().bottom ?? 72));
    panelRef.current?.querySelector<HTMLAnchorElement>("a")?.focus();
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const close = () => setOpen(false);
  const items = [...nav, { label: "Account", href: routes.account }];

  return (
    <div className="lg:hidden">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((v) => !v)}
        className="-mr-2 grid size-11 place-items-center rounded-full text-charcoal transition-colors hover:bg-charcoal/5"
      >
        {open ? <X className="size-6" aria-hidden /> : <Menu className="size-6" aria-hidden />}
      </button>

      {mounted && createPortal(
      <div
        id={panelId}
        ref={panelRef}
        hidden={!open}
        style={{ top }}
        className="fixed inset-x-0 bottom-0 z-[60] overflow-y-auto bg-white lg:hidden"
      >
        <nav aria-label="Mobile" className="container-x pt-6 pb-12">
          <ul className="divide-y divide-charcoal/10 border-y border-charcoal/10">
            {items.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={close}
                  className="flex min-h-16 items-center text-2xl font-semibold tracking-tight text-charcoal"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>,
      document.body,
      )}
    </div>
  );
}

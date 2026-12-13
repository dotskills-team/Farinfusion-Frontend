"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSelector } from "react-redux";
import { Heart, House, LayoutGrid, ShoppingBag, type LucideIcon } from "lucide-react";
import { RootState } from "@/redux/store";
import { cn } from "@/lib/utils";

const subscribe = () => () => {};

function NavItem({
  href,
  label,
  icon: Icon,
  active,
  count = 0,
}: {
  href: string;
  label: string;
  icon: LucideIcon;
  active: boolean;
  count?: number;
}) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={cn(
        "relative flex h-16 flex-col items-center justify-center gap-1 text-[11px] font-semibold transition-colors active:scale-95",
        active ? "text-[#e1c55c]" : "text-slate-300",
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "absolute top-1 h-1 rounded-full bg-[#e1c55c] transition-all duration-300",
          active ? "w-6 opacity-100" : "w-0 opacity-0",
        )}
      />
      <span className="relative">
        <Icon className="h-[22px] w-[22px]" strokeWidth={active ? 2.4 : 1.8} />
        {count > 0 && (
          <span className="absolute -right-2.5 -top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#e1c55c] px-1 text-[10px] font-bold leading-none text-[#1e2a38] ring-2 ring-[#1e2a38]">
            {count}
          </span>
        )}
      </span>
      {label}
    </Link>
  );
}

/**
 * Bottom menu on small screens. The middle column is only the seat and label of
 * the AI button, which ShopAssistantWidget places on top of it.
 */
export default function MobileBottomNav() {
  const pathname = usePathname();
  const cartCount = useSelector((state: RootState) => state.cart.items.length);
  const wishCount = useSelector((state: RootState) => state.wish.items.length);
  // Saved carts exist only in the browser, so the badges wait for it
  const inBrowser = useSyncExternalStore(subscribe, () => true, () => false);

  return (
    <nav
      aria-label="Main menu"
      className="fixed inset-x-0 bottom-0 z-40 h-[var(--bottom-nav)] rounded-t-3xl border-t border-[#e1c55c]/60 bg-[#1e2a38] shadow-[0_-8px_24px_rgba(30,42,56,0.25)] lg:hidden"
    >
      {/* Raised seat behind the AI button */}
      <span
        aria-hidden="true"
        className="absolute -top-6 left-1/2 h-[72px] w-[72px] -translate-x-1/2 rounded-full border-t border-[#e1c55c]/60 bg-[#1e2a38] [body[data-action-bar]_&]:hidden"
      />
      <div className="relative grid grid-cols-5">
        <NavItem href="/" label="Home" icon={House} active={pathname === "/"} />
        <NavItem
          href="/shop"
          label="Shop"
          icon={LayoutGrid}
          active={pathname.startsWith("/shop") || pathname.startsWith("/product/")}
        />
        <span aria-hidden="true" className="flex h-16 items-end justify-center pb-1 text-[11px] font-semibold text-[#e1c55c]">
          Ask AI
        </span>
        <NavItem
          href="/wishlist"
          label="Wishlist"
          icon={Heart}
          active={pathname === "/wishlist"}
          count={inBrowser ? wishCount : 0}
        />
        <NavItem
          href="/cart"
          label="Cart"
          icon={ShoppingBag}
          active={pathname === "/cart"}
          count={inBrowser ? cartCount : 0}
        />
      </div>
    </nav>
  );
}

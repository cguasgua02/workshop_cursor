import Link from "next/link";

import { BrandMark } from "@/components/marketlab/brand-mark";
import { HeaderAuth } from "@/components/marketlab/header-auth";
import { ThemeToggle } from "@/components/marketlab/theme-toggle";
import { getAuthHeaderState } from "@/lib/auth/queries";
import { cn } from "@/lib/utils";

function NavLink({
  href,
  label,
  active,
}: {
  href: string;
  label: string;
  active: boolean;
}) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={cn(
        "rounded-full px-3 py-1.5 text-sm font-medium transition-colors",
        active
          ? "bg-accent text-accent-foreground"
          : "text-muted-foreground hover:bg-muted hover:text-foreground",
      )}
    >
      {label}
    </Link>
  );
}

export async function Header({ currentPath }: { currentPath?: string }) {
  const auth = await getAuthHeaderState();
  const marketsActive =
    currentPath === "/markets" || currentPath?.startsWith("/markets/");
  const positionsActive = currentPath === "/positions";

  return (
    <header className="sticky top-0 z-30 border-b bg-background/85 backdrop-blur supports-[backdrop-filter]:bg-background/70">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
        <div className="flex items-center gap-2 sm:gap-5">
          <Link
            href="/markets"
            className="rounded-md outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
            aria-label="MarketLab home"
          >
            <BrandMark />
          </Link>
          <nav
            aria-label="Main"
            className="flex items-center gap-1 rounded-full border bg-card/60 p-1"
          >
            <NavLink
              href="/markets"
              label="Markets"
              active={Boolean(marketsActive)}
            />
            <NavLink
              href="/positions"
              label="My Positions"
              active={positionsActive}
            />
          </nav>
        </div>

        <div className="flex items-center gap-2">
          <HeaderAuth auth={auth} />
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}

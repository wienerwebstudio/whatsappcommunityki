"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  LogOut,
  Megaphone,
  Menu,
  PlusCircle,
  QrCode,
  Settings,
  Users,
  X,
} from "lucide-react";
import { Logo } from "@/components/ui/logo";
import { Button } from "@/components/ui/button";
import { useStore } from "@/lib/store";
import { cn, initials } from "@/lib/utils";

const NAV = [
  { href: "/app", label: "Übersicht", icon: LayoutDashboard, exact: true },
  { href: "/app/campaigns/new", label: "Neue Anzeige", icon: PlusCircle },
  { href: "/app/campaigns", label: "Anzeigen", icon: Megaphone, exact: true },
  { href: "/app/contacts", label: "Kontakte", icon: Users },
  { href: "/app/opt-in", label: "Anmeldeseite", icon: QrCode },
  { href: "/app/settings", label: "Einstellungen", icon: Settings },
];

export default function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { ready, currentTenant, logout } = useStore();
  const router = useRouter();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = React.useState(false);

  React.useEffect(() => {
    if (ready && !currentTenant) router.replace("/login");
  }, [ready, currentTenant, router]);

  React.useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  if (!ready || !currentTenant) {
    return (
      <div className="flex min-h-dvh items-center justify-center bg-background">
        <div className="flex items-center gap-3 text-muted-foreground">
          <span className="size-5 animate-spin rounded-full border-2 border-brand-200 border-t-brand-600" />
          Lädt …
        </div>
      </div>
    );
  }

  const isActive = (item: (typeof NAV)[number]) =>
    item.exact ? pathname === item.href : pathname.startsWith(item.href);

  const NavLinks = () => (
    <nav className="flex flex-1 flex-col gap-1">
      {NAV.map((item) => {
        const active = isActive(item);
        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
              active
                ? "bg-brand-50 text-brand-700"
                : "text-muted-foreground hover:bg-muted hover:text-foreground",
            )}
          >
            <item.icon
              className={cn("size-[18px]", active && "text-brand-600")}
            />
            {item.label}
          </Link>
        );
      })}
    </nav>
  );

  const TenantCard = () => (
    <div className="flex items-center gap-3 rounded-xl border border-border bg-muted/50 p-3">
      <span
        className="flex size-9 shrink-0 items-center justify-center rounded-lg text-sm font-semibold text-white"
        style={{ backgroundColor: currentTenant.brandColor }}
      >
        {initials(currentTenant.name)}
      </span>
      <div className="min-w-0 flex-1">
        <div className="truncate text-sm font-semibold">
          {currentTenant.name}
        </div>
        <div className="truncate text-xs text-muted-foreground">
          Plan {currentTenant.plan}
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-dvh bg-background">
      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col border-r border-border bg-card p-4 lg:flex">
        <div className="px-2 py-2">
          <Link href="/app">
            <Logo />
          </Link>
        </div>
        <div className="mt-4 flex-1">
          <NavLinks />
        </div>
        <div className="space-y-3">
          <TenantCard />
          <button
            onClick={() => {
              logout();
              router.push("/login");
            }}
            className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <LogOut className="size-[18px]" /> Abmelden
          </button>
        </div>
      </aside>

      {/* Mobile header */}
      <div className="sticky top-0 z-30 flex items-center justify-between border-b border-border bg-card/90 px-4 py-3 backdrop-blur lg:hidden">
        <Link href="/app">
          <Logo />
        </Link>
        <Button
          variant="outline"
          size="icon"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Menü"
        >
          {mobileOpen ? <Menu className="size-5" /> : <Menu className="size-5" />}
        </Button>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div
            className="absolute inset-0 bg-black/40"
            onClick={() => setMobileOpen(false)}
          />
          <div className="absolute inset-y-0 left-0 flex w-72 flex-col bg-card p-4 shadow-xl">
            <div className="mb-4 flex items-center justify-between px-2">
              <Logo />
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setMobileOpen(false)}
              >
                <X className="size-5" />
              </Button>
            </div>
            <NavLinks />
            <div className="space-y-3">
              <TenantCard />
              <button
                onClick={() => {
                  logout();
                  router.push("/login");
                }}
                className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground"
              >
                <LogOut className="size-[18px]" /> Abmelden
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main */}
      <main className="lg:pl-64">
        <div className="mx-auto max-w-5xl px-5 py-8">{children}</div>
      </main>
    </div>
  );
}

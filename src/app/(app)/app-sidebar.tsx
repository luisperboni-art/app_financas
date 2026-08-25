"use client";

import { useState } from "react";
import Link from "next/link";
import { LogOut, Menu, Wallet } from "lucide-react";
import { logout } from "@/lib/actions/auth";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { NavLinks } from "@/components/nav-links";
import { ThemeToggle } from "@/components/theme-toggle";

function SidebarContent({
  email,
  onNavigate,
}: {
  email?: string;
  onNavigate?: () => void;
}) {
  return (
    <div className="flex h-full flex-col">
      <div className="flex h-14 items-center gap-2 border-b px-4 font-semibold">
        <Wallet className="size-5 text-primary" />
        Finanças
      </div>
      <nav className="flex-1 space-y-1 p-3">
        <NavLinks onNavigate={onNavigate} />
      </nav>
      <div className="border-t p-3">
        <div className="flex items-center justify-between px-2 pb-2">
          <p className="truncate text-xs text-muted-foreground">{email}</p>
          <ThemeToggle />
        </div>
        <form action={logout}>
          <Button
            variant="ghost"
            className="w-full justify-start gap-2 text-muted-foreground"
            type="submit"
          >
            <LogOut className="size-4" />
            Sair
          </Button>
        </form>
      </div>
    </div>
  );
}

export function DesktopSidebar({ email }: { email?: string }) {
  return (
    <aside className="hidden w-64 shrink-0 border-r bg-sidebar md:flex md:flex-col">
      <SidebarContent email={email} />
    </aside>
  );
}

export function MobileHeader({ email }: { email?: string }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="flex h-14 items-center gap-3 border-b px-4 md:hidden">
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger asChild>
          <Button variant="ghost" size="icon">
            <Menu className="size-5" />
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="w-64 p-0">
          <SheetTitle className="sr-only">Menu</SheetTitle>
          <SidebarContent email={email} onNavigate={() => setOpen(false)} />
        </SheetContent>
      </Sheet>
      <Link
        href="/dashboard"
        className="flex flex-1 items-center gap-2 font-semibold"
      >
        <Wallet className="size-5 text-primary" />
        Finanças
      </Link>
      <ThemeToggle />
    </header>
  );
}

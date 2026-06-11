"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { getNavIcon } from "@/components/layout/nav-icons";
import type { NavIconKey } from "@/components/layout/nav-icons";
import { cn } from "@/lib/cn";
import { Badge } from "@/components/ui/badge";

export interface NavItemConfig {
  label: string;
  href?: string;
  iconKey: NavIconKey;
  badge?: string;
  disabled?: boolean;
}

interface NavLinkProps {
  item: NavItemConfig;
}

function navItemClassName(isActive: boolean, disabled?: boolean) {
  return cn(
    "flex items-center gap-3 rounded-md px-4 py-3 transition-colors",
    disabled &&
      "cursor-not-allowed text-menu-2 text-gray-5/60",
    !disabled &&
      isActive &&
      "border border-border bg-white text-menu-1 text-gray-10",
    !disabled &&
      !isActive &&
      "text-menu-2 text-gray-5 hover:text-gray-10",
  );
}

export function NavLink({ item }: NavLinkProps) {
  const pathname = usePathname();

  if (item.disabled || !item.href) {
    return (
      <span
        className={navItemClassName(false, true)}
        aria-disabled="true"
        title="Coming soon"
      >
        {getNavIcon(item.iconKey)}
        <span className="flex-1">{item.label}</span>
        {item.badge && <Badge variant="count">{item.badge}</Badge>}
      </span>
    );
  }

  const isActive =
    item.href === "/"
      ? pathname === "/"
      : pathname === item.href || pathname.startsWith(`${item.href}/`);

  return (
    <Link
      href={item.href}
      className={navItemClassName(isActive)}
      aria-current={isActive ? "page" : undefined}
    >
      {getNavIcon(item.iconKey)}
      <span className="flex-1">{item.label}</span>
      {item.badge && <Badge variant="count">{item.badge}</Badge>}
    </Link>
  );
}

"use client";

import * as React from "react";
import { cn } from "@/lib/utils"; // se você não tiver, posso te passar um cn simples
import { useSidecar } from "./sidebar-context";
import { PanelLeft, X } from "lucide-react";

const DESKTOP_WIDTH = "w-64"; // aberto
const DESKTOP_COLLAPSED_WIDTH = "w-16"; // fechado (só ícones)

export function SidebarLayout({
  sidebar,
  children,
}: {
  sidebar: React.ReactNode;
  children: React.ReactNode;
}) {
  const { collapsed } = useSidecar();

  return (
    <div className="min-h-dvh bg-background">
      <div className="flex">
        {sidebar}

        {/* area principal: empurra conforme largura do sidebar no desktop */}
        <main
          className={cn(
            "min-h-dvh flex-1 transition-[margin] duration-200",
            "md:ml-0", // a gente não usa margin-left fixa; o sidebar fica no fluxo
          )}
          data-collapsed={collapsed ? "true" : "false"}
        >
          {children}
        </main>
      </div>
    </div>
  );
}

export function SidecarTrigger({
  className,
  variant = "auto",
}: {
  className?: string;
  variant?: "auto" | "collapse" | "mobile";
}) {
  const { isMobile, toggleCollapsed, toggleMobile } = useSidecar();

  const onClick = () => {
    if (variant === "collapse") return toggleCollapsed();
    if (variant === "mobile") return toggleMobile();
    // auto
    return isMobile ? toggleMobile() : toggleCollapsed();
  };

  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "inline-flex items-center justify-center rounded-md  bg-background hover:bg-muted transition",
        "h-8 w-8",
        className,
      )}
      aria-label="Toggle sidebar"
    >
      <PanelLeft className="size-5" />
    </button>
  );
}

export function Sidecar({
  header,
  children,
  className,
}: {
  header?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  const { collapsed, isMobile, mobileOpen, setMobileOpen } = useSidecar();

  // fecha ao clicar no overlay
  const closeMobile = () => setMobileOpen(false);

  return (
    <>
      {/* DESKTOP sidebar */}
      <aside
        className={cn(
          "hidden md:flex shrink-0 border-r bg-background",
          "transition-[width] duration-200",
          collapsed ? DESKTOP_COLLAPSED_WIDTH : DESKTOP_WIDTH,
          className,
        )}
        aria-label="Sidebar"
        data-collapsed={collapsed ? "true" : "false"}
      >
        <div className="flex h-dvh w-full flex-col">
          {header}
          <div className="flex-1 overflow-auto">{children}</div>
        </div>
      </aside>

      {/* MOBILE drawer */}
      <div className={cn("md:hidden")}>
        {/* overlay */}
        <div
          className={cn(
            "fixed inset-0 z-40 bg-black/40 transition-opacity",
            mobileOpen ? "opacity-100" : "pointer-events-none opacity-0",
          )}
          onClick={closeMobile}
          aria-hidden="true"
        />

        {/* drawer */}
        <aside
          className={cn(
            "fixed inset-y-0 left-0 z-50 w-72 max-w-[85vw] border-r bg-background shadow-lg",
            "transition-transform duration-200",
            mobileOpen ? "translate-x-0" : "-translate-x-full",
          )}
          aria-label="Mobile Sidebar"
        >
          <div className="flex h-dvh flex-col">
            <div className="flex items-center justify-between border-b px-3 py-3">
              <div className="font-semibold">Menu</div>
              <button
                type="button"
                onClick={closeMobile}
                className="inline-flex h-9 w-9 items-center justify-center rounded-md hover:bg-muted"
                aria-label="Close sidebar"
              >
                <X className="size-5" />
              </button>
            </div>

            {header && <div className="border-b">{header}</div>}

            <div className="flex-1 overflow-auto">{children}</div>
          </div>
        </aside>
      </div>
    </>
  );
}

/**
 * Item de menu pronto:
 * - quando colapsado no desktop, mostra só ícone + tooltip via title
 * - quando aberto, mostra ícone + texto
 */
export function SidecarItem({
  icon: Icon,
  label,
  active,
  onClick,
  href,
}: {
  icon: React.ElementType;
  label: string;
  active?: boolean;
  onClick?: () => void;
  href?: string;
}) {
  const { collapsed, isMobile, setMobileOpen } = useSidecar();

  const content = (
    <div
      className={cn(
        "flex items-center gap-3   px-3 py-2  text-sm transition",
        !collapsed && active
          ? "bg-neutral-100/20 text-primary mr-2 rounded"
          : "",
        collapsed && active
          ? "border-r-4 border-primary  font-medium  text-primary"
          : "",
      )}
      title={collapsed && !isMobile ? label : undefined}
    >
      <Icon className="size-5 shrink-0" />
      <span
        className={cn("truncate", collapsed && !isMobile ? "hidden" : "block")}
      >
        {label}
      </span>
    </div>
  );

  const handleClick = () => {
    onClick?.();
    if (isMobile) setMobileOpen(false);
  };

  if (href) {
    return (
      <a href={href} onClick={handleClick}>
        {content}
      </a>
    );
  }

  return (
    <button type="button" className="w-full text-left" onClick={handleClick}>
      {content}
    </button>
  );
}

/** header/brand (opcional) que respeita colapso */
export function SidecarBrand({
  title = "Sua marca",
  subtitle,
  icon: Icon,
}: {
  title?: string;
  subtitle?: string;
  icon?: React.ElementType;
}) {
  const { collapsed, isMobile } = useSidecar();

  return (
    <div className="flex items-center gap-3 px-3 py-4">
      <div className="flex h-10 w-10 items-center justify-center rounded-md bg-muted">
        {Icon ? (
          <Icon className="size-5" />
        ) : (
          <span className="text-sm">AI</span>
        )}
      </div>

      <div className={cn(collapsed && !isMobile ? "hidden" : "block")}>
        <div className="font-semibold leading-tight">{title}</div>
        {subtitle ? (
          <div className="text-xs text-muted-foreground">{subtitle}</div>
        ) : null}
      </div>
    </div>
  );
}

"use client";

import * as React from "react";
import { usePathname } from "next/navigation";
import {
  Sidecar,
  SidecarBrand,
  SidecarItem,
} from "@/components/sidebar/sidebar";
import { LayoutDashboard, Bot, Users, Settings } from "lucide-react";

export function AppSidebar() {
  const pathname = usePathname();

  const isActive = (href: string) =>
    pathname === href || (href !== "/" && pathname.startsWith(`${href}/`));

  return (
    <Sidecar
      header={<SidecarBrand title="SoftuiAi" subtitle="IA para negócios" />}
    >
      <nav className="ps-2 py-2 space-y-1">
        <SidecarItem
          icon={LayoutDashboard}
          label="Dashboard"
          href="/"
          active={isActive("/")}
        />
        <SidecarItem
          icon={Bot}
          label="Prompts"
          href="/prompts"
          active={isActive("/prompts")}
        />
        <SidecarItem
          icon={Users}
          label="Clientes"
          href="/clientes"
          active={isActive("/clientes")}
        />
        <SidecarItem
          icon={Settings}
          label="Configurações"
          href="/configuracoes"
          active={isActive("/configuracoes")}
        />
      </nav>
    </Sidecar>
  );
}

"use client";

import * as React from "react";
import {
  Sidecar,
  SidecarBrand,
  SidecarItem,
} from "@/components/sidebar/sidebar";
import { LayoutDashboard, Bot, Users, Settings } from "lucide-react";

export function AppSidebar() {
  return (
    <Sidecar
      header={<SidecarBrand title="SoftuiAi" subtitle="IA para negócios" />}
    >
      <nav className="ps-2 py-2 space-y-1">
        <SidecarItem icon={LayoutDashboard} label="Dashboard" href="#" active />
        <SidecarItem icon={Bot} label="Prompts" href="#" />
        <SidecarItem icon={Users} label="Clientes" href="#" />
        <SidecarItem icon={Settings} label="Configurações" href="#" />
      </nav>
    </Sidecar>
  );
}

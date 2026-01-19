"use client";

import * as React from "react";

type SidecarContextValue = {
  collapsed: boolean; // desktop: true = só ícones
  setCollapsed: (v: boolean) => void;
  toggleCollapsed: () => void;

  mobileOpen: boolean; // mobile drawer aberto
  setMobileOpen: (v: boolean) => void;
  toggleMobile: () => void;

  isMobile: boolean;
};

const SidecarContext = React.createContext<SidecarContextValue | null>(null);

function useMediaQuery(query: string) {
  const [matches, setMatches] = React.useState(false);

  React.useEffect(() => {
    const mql = window.matchMedia(query);
    const onChange = () => setMatches(mql.matches);

    onChange();
    mql.addEventListener?.("change", onChange);
    return () => mql.removeEventListener?.("change", onChange);
  }, [query]);

  return matches;
}

export function SidecarProvider({
  children,
  storageKey = "sidecar_collapsed",
}: {
  children: React.ReactNode;
  storageKey?: string;
}) {
  const isMobile = useMediaQuery("(max-width: 767px)");

  const [collapsed, setCollapsed] = React.useState(false);
  const [mobileOpen, setMobileOpen] = React.useState(false);

  // load persisted collapsed state
  React.useEffect(() => {
    try {
      const raw = localStorage.getItem(storageKey);
      if (raw === "1") setCollapsed(true);
      if (raw === "0") setCollapsed(false);
    } catch {}
  }, [storageKey]);

  // persist collapsed state
  React.useEffect(() => {
    try {
      localStorage.setItem(storageKey, collapsed ? "1" : "0");
    } catch {}
  }, [collapsed, storageKey]);

  // when switching to desktop, close mobile drawer
  React.useEffect(() => {
    if (!isMobile) setMobileOpen(false);
  }, [isMobile]);

  const toggleCollapsed = React.useCallback(() => setCollapsed((v) => !v), []);
  const toggleMobile = React.useCallback(() => setMobileOpen((v) => !v), []);

  const value = React.useMemo<SidecarContextValue>(
    () => ({
      collapsed,
      setCollapsed,
      toggleCollapsed,
      mobileOpen,
      setMobileOpen,
      toggleMobile,
      isMobile,
    }),
    [collapsed, mobileOpen, isMobile, toggleCollapsed, toggleMobile],
  );

  return (
    <SidecarContext.Provider value={value}>{children}</SidecarContext.Provider>
  );
}

export function useSidecar() {
  const ctx = React.useContext(SidecarContext);
  if (!ctx) throw new Error("useSidecar must be used within SidecarProvider");
  return ctx;
}

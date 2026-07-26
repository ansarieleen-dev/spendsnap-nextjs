"use client";

import { AppStateProvider } from "@/context/AppStateContext";
import { UIProvider } from "@/context/UIContext";
import AppShell from "@/components/AppShell";

export default function Home() {
  return (
    <AppStateProvider>
      <UIProvider>
        <AppShell />
      </UIProvider>
    </AppStateProvider>
  );
}

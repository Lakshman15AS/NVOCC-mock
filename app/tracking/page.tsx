"use client";

import { VoltusThemeProvider } from "@/components/voltuswave/theme-provider";
import { TrackingPage } from "@/components/voltuswave/tracking-page";

export default function TrackingRoute() {
  return (
    <VoltusThemeProvider>
      <TrackingPage />
    </VoltusThemeProvider>
  );
}

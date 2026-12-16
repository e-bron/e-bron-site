"use client";

import { useSearchParams } from "next/navigation";
import { SalonExplorer } from "@/components/map/salon-explorer";
import type { SalonType } from "@/lib/salons";

export function MapPageClient() {
  const params = useSearchParams();
  const q = params.get("q") ?? "";
  const tip = params.get("tip");
  const type: SalonType | "all" = tip === "barber" || tip === "beauty" ? tip : "all";
  return <SalonExplorer key={`${q}|${type}`} initialQuery={q} initialType={type} fullHeight />;
}

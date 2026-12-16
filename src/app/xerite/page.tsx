import type { Metadata } from "next";
import { Suspense } from "react";
import { MapPageClient } from "./map-page-client";

export const metadata: Metadata = {
  title: "Xəritə — yaxınlıqdakı salonlar",
  description: "Bakıda bərbərxana və gözəllik salonlarını xəritədə tapın, reytinq və boş vaxtlarına baxın.",
};

export default function MapPage() {
  return (
    <div className="mx-auto max-w-[1600px] px-3 pt-4 pb-10 sm:px-6">
      <div className="mb-4 flex flex-col gap-1 px-1">
        <h1 className="font-display text-2xl font-semibold tracking-tight text-fg sm:text-3xl">Salonları kəşf et</h1>
        <p className="text-sm text-muted">Xəritədəki salonlar nümunə məqsədilə göstərilir.</p>
      </div>
      <Suspense fallback={<div className="h-[70vh] animate-pulse rounded-3xl border border-line bg-surface-2" />}>
        <MapPageClient />
      </Suspense>
    </div>
  );
}

"use client";

import dynamic from "next/dynamic";

const ServiceAreaMap = dynamic(() => import("./ServiceAreaMap"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center bg-ink-800 text-sm text-slate-400">
      Chargement de la carte…
    </div>
  ),
});

export default function MapWrapper() {
  return <ServiceAreaMap />;
}

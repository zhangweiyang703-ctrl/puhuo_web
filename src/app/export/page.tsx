"use client";

import dynamic from "next/dynamic";

const ExportStudio = dynamic(() => import("@/components/export/ExportStudio"), {
  ssr: false,
  loading: () => (
    <div className="flex min-h-screen items-center justify-center bg-night font-mono text-[11px] tracking-[0.3em] text-cyan">
      LOADING ASSET STUDIO…
    </div>
  )
});

export default function Page() {
  return <ExportStudio />;
}

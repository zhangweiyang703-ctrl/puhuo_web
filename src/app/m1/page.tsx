"use client";

import dynamic from "next/dynamic";

const M1StageV8 = dynamic(() => import("@/components/m1/M1StageV8"), {
  ssr: false,
  loading: () => (
    <div className="flex h-screen items-center justify-center bg-[#0b0d11] font-mono text-[11px] tracking-[0.3em] text-cyan">
      正在打开普火数字宣传册…
    </div>
  )
});

export default function Page() {
  return <M1StageV8 />;
}

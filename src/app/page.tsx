"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

const M1StageV8 = dynamic(() => import("@/components/m1/M1StageV8"), {
  ssr: false,
  loading: () => <Boot text="正在打开普火数字宣传册" />
});
const ExportStudio = dynamic(() => import("@/components/export/ExportStudio"), {
  ssr: false,
  loading: () => <Boot text="正在打开素材管理" />
});

function Boot({ text }: { text: string }) {
  return (
    <div className="flex h-screen items-center justify-center bg-night font-mono text-[11px] tracking-[0.3em] text-cyan">
      {text}
    </div>
  );
}

type View = "m1" | "export" | "book" | "ai" | "cases-v2" | "cases-v3" | "cases-v4";
const BookStageV4 = dynamic(() => import("@/components/casebook-v4/BookStageV4"), { ssr: false, loading: () => <Boot text="LOADING V4 动态案例画册" /> });
const CasesV3Stage = dynamic(() => import("@/components/casebook-v3/CasesV3Stage"), { ssr: false, loading: () => <Boot text="LOADING 三维案例画册" /> });
const CasesStage = dynamic(() => import("@/components/casebook/CasesStage"), { ssr: false, loading: () => <Boot text="LOADING 动态案例画册" /> });
const AiServiceStage = dynamic(() => import("@/components/aiservice/AiServiceStage"), {
  ssr: false,
  loading: () => <Boot text="正在打开 AI 客服样板" />
});

export default function Home() {
  const [view, setView] = useState<View>("m1");

  useEffect(() => {
    const v = new URLSearchParams(window.location.search).get("view");
    if (v === "export" || v === "book" || v === "ai" || v === "cases-v2" || v === "cases-v3" || v === "cases-v4") setView(v);
  }, []);

  if (view === "export") return <ExportStudio />;
  // V8：默认与 book 视图统一使用新版编辑式数字宣传册
  if (view === "book") return <M1StageV8 />;
  if (view === "ai") return <AiServiceStage />;
  if (view === "cases-v2") return <CasesStage />;
  if (view === "cases-v3") return <CasesV3Stage />;
  if (view === "cases-v4") return <BookStageV4 />;
  return <M1StageV8 />;
}





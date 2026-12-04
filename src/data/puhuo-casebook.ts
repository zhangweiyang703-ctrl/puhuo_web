export type CaseTheme = "navy" | "green" | "wine" | "graphite";

export type CasePageDef = {
  id: string; chapter: string; pageNo: string; smallLabel: string;
  bigTitle: string; subTitle: string; description: string;
  hugeWord?: string; theme: CaseTheme; videoSrc: string;
  overlay: number; titlePosition?: "left" | "right" | "center";
};

export const PUHUO_CASE_PAGES: CasePageDef[] = [
  { id: "ai-service-left", chapter: "案例 01", pageNo: "01", smallLabel: "AI 私域客服",
    bigTitle: "让每一次对话，\n都有回应。", subTitle: "AI 私域客服", description: "从理解需求，到持续服务。",
    hugeWord: "回应", theme: "navy", videoSrc: "/assets/case-videos/ai-service-left.mp4", overlay: 0.22, titlePosition: "left" },
  { id: "ai-service-right", chapter: "案例 01", pageNo: "02", smallLabel: "AI 私域客服",
    bigTitle: "对话在流动，\n服务在发生。", subTitle: "持续、自然、可追踪的服务体验", description: "让每一次互动都成为服务的一部分。",
    hugeWord: "服务", theme: "navy", videoSrc: "/assets/case-videos/ai-service-right.mp4", overlay: 0.26, titlePosition: "right" },
  { id: "ai-growth-left", chapter: "案例 02", pageNo: "03", smallLabel: "AI 获客",
    bigTitle: "让每一条线索，\n持续生长。", subTitle: "AI 获客", description: "从发现意向，到推动转化。",
    hugeWord: "生长", theme: "green", videoSrc: "/assets/case-videos/ai-growth-left.mp4", overlay: 0.16, titlePosition: "left" },
  { id: "ai-growth-right", chapter: "案例 02", pageNo: "04", smallLabel: "AI 获客",
    bigTitle: "把分散意向，\n连成增长路径。", subTitle: "线索识别与持续跟进", description: "让增长拥有更清晰的路径。",
    hugeWord: "连接", theme: "green", videoSrc: "/assets/case-videos/ai-growth-right.mp4", overlay: 0.22, titlePosition: "right" },
  { id: "ai-drama-left", chapter: "案例 03", pageNo: "05", smallLabel: "AI 漫剧平台",
    bigTitle: "让一个故事，\n成为一部作品。", subTitle: "AI 漫剧平台", description: "从创意文本，到连续影像。",
    hugeWord: "成像", theme: "wine", videoSrc: "/assets/case-videos/ai-drama-left.mp4", overlay: 0.24, titlePosition: "left" },
  { id: "ai-drama-right", chapter: "案例 03", pageNo: "06", smallLabel: "AI 漫剧平台",
    bigTitle: "从脚本、分镜，\n到完整镜头。", subTitle: "内容生成与镜头表达", description: "让内容生产进入连续流程。",
    hugeWord: "镜头", theme: "wine", videoSrc: "/assets/case-videos/ai-drama-right.mp4", overlay: 0.26, titlePosition: "right" },
  { id: "ai-create-left", chapter: "案例 04", pageNo: "07", smallLabel: "内容共创",
    bigTitle: "让灵感进入，\n可以交付的流程。", subTitle: "内容共创", description: "从输入想法，到形成表达。",
    hugeWord: "输入", theme: "graphite", videoSrc: "/assets/case-videos/ai-create-left.mp4", overlay: 0.24, titlePosition: "left" },
  { id: "ai-create-right", chapter: "案例 04", pageNo: "08", smallLabel: "内容共创",
    bigTitle: "从敲下第一个字，\n到搭起完整结构。", subTitle: "创意、结构与交付", description: "让灵感逐步形成可执行成果。",
    hugeWord: "结构", theme: "graphite", videoSrc: "/assets/case-videos/ai-create-right.mp4", overlay: 0.26, titlePosition: "right" },
];

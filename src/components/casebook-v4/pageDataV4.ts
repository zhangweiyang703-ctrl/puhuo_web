export type V4CasePage = {
  id: string;
  chapter: string;
  title: string[];
  subtitle: string;
  note: string;
  pageNo: string;
  totalPages: string;
  videoSrc: string;
};

/**
 * V4 intentionally contains one finished case. More spreads are added only
 * after their real MiniMax assets exist; the UI never fabricates completed work.
 */
export const AI_CUSTOMER_SERVICE_V4: V4CasePage = {
  id: "ai-private-service",
  chapter: "案例 01 · AI 私域客服",
  title: ["让每一次对话，", "都有回应。"],
  subtitle: "从理解需求，到持续服务。",
  note: "让每一次沟通，都能形成持续、自然、可追踪的服务体验。",
  pageNo: "01",
  totalPages: "01",
  videoSrc: "/assets/case-videos/ai-service-left.mp4",
};

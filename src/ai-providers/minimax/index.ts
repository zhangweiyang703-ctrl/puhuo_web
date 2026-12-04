/**
 * MiniMax-H3 唯一视频生成模型适配器（双模型架构）
 * 实测验证通道（2026-11-08，task 461199379181779）：
 *   提交 POST https://api.minimaxi.com/v2/video_generation
 *   查询 GET  https://api.minimaxi.com/v2/query/video_generation/{task_id}
 *   下载      content.url（官方仅保留约7天，必须及时归档）
 * 规则：异步任务、幂等提交、付费默认关闭。
 */
import { createHash } from "crypto";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "fs";
import path from "path";

export const MINIMAX_VIDEO_MODEL = "MiniMax-H3";
const BASE = "https://api.minimaxi.com";
const TASK_STORE = String.raw`E:\puhuowork\two\config\page-generation\_tasks\video-tasks.json`;

/** 官方实测价：768P≈0.5元/秒，2K≈0.8元/秒（以控制台账单为准） */
export function estimateCostCny(resolution: string, seconds: number): number {
  return seconds * (resolution === "2K" ? 0.8 : 0.5);
}

export interface VideoTask {
  task_id: string;
  prompt: string;
  model: string;
  resolution: string;
  duration: number;
  ratio: string;
  status: "submitted" | "running" | "succeeded" | "failed" | "timeout_polling";
  est_cost_cny: number;
  file?: string;
  usage?: Record<string, number>;
  submitted_at: string;
}

function loadStore(): Record<string, VideoTask> {
  return existsSync(TASK_STORE) ? JSON.parse(readFileSync(TASK_STORE, "utf-8")) : {};
}
function saveStore(s: Record<string, VideoTask>) {
  mkdirSync(path.dirname(TASK_STORE), { recursive: true });
  writeFileSync(TASK_STORE, JSON.stringify(s, null, 2), "utf-8");
}
function promptHash(t: Omit<VideoTask, "task_id" | "status" | "est_cost_cny" | "submitted_at">) {
  return createHash("sha256").update(`${t.model}|${t.prompt}|${t.duration}|${t.resolution}|${t.ratio}`).digest("hex").slice(0, 16);
}

export async function submitVideo(opts: {
  prompt: string;
  duration: number;
  resolution: "768P" | "2K";
  ratio: string;
  /** 付费总开关：调用方必须先获得负责人显式授权 */
  paidAuthorized: boolean;
}): Promise<VideoTask> {
  if (!opts.paidAuthorized) throw new Error("[minimax] 付费视频未获授权（需 --approve-paid / authorizePaidVideo）");
  const key = process.env.MINIMAX_API_KEY;
  if (!key) throw new Error("[minimax] 缺少 MINIMAX_API_KEY 环境变量");

  const store = loadStore();
  const ph = promptHash({ prompt: opts.prompt, model: MINIMAX_VIDEO_MODEL, duration: opts.duration, resolution: opts.resolution, ratio: opts.ratio });
  const existing = store[ph];
  if (existing && ["submitted", "running", "succeeded"].includes(existing.status)) {
    return existing; // 幂等：绝不重复提交已存在任务
  }

  const res = await fetch(`${BASE}/v2/video_generation`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${key}` },
    body: JSON.stringify({
      model: MINIMAX_VIDEO_MODEL,
      content: [{ type: "text", text: opts.prompt }],
      duration: opts.duration,
      resolution: opts.resolution,
      ratio: opts.ratio,
    }),
  });
  if (!res.ok) throw new Error(`[minimax] 提交失败 HTTP ${res.status}: ${await res.text()}`);
  const { task_id } = (await res.json()) as { task_id: string };

  const task: VideoTask = {
    task_id, prompt: opts.prompt, model: MINIMAX_VIDEO_MODEL, resolution: opts.resolution,
    duration: opts.duration, ratio: opts.ratio, status: "submitted",
    est_cost_cny: estimateCostCny(opts.resolution, opts.duration),
    submitted_at: new Date().toISOString(),
  };
  store[ph] = task; saveStore(store);
  return task;
}

export async function queryVideo(taskId: string): Promise<{ status: string; url?: string; usage?: Record<string, number> }> {
  const key = process.env.MINIMAX_API_KEY;
  if (!key) throw new Error("[minimax] 缺少 MINIMAX_API_KEY 环境变量");
  const res = await fetch(`${BASE}/v2/query/video_generation/${taskId}`, {
    headers: { Authorization: `Bearer ${key}` },
  });
  if (!res.ok) throw new Error(`[minimax] 查询失败 HTTP ${res.status}`);
  const { task } = (await res.json()) as { task: { status: string; content?: { url?: string }; usage?: Record<string, number> } };
  return { status: task.status, url: task.content?.url, usage: task.usage };
}

/**
 * GLM-5.3 唯一文本/代码模型适配器（双模型架构）
 * 规则：无备用模型、无自动降级；失败即抛错并停止任务。
 * 服务端专用：密钥来自环境变量，绝不进入前端代码。
 */
export const GLM_MODEL = "glm-5.3";
const GLM_BASE = "https://open.bigmodel.cn/api/v1";

export interface GlmUsage {
  prompt_tokens: number;
  completion_tokens: number;
  total_tokens: number;
}

export interface GlmTextResult {
  content: string;
  model: string;
  usage: GlmUsage | null;
  cost_cny: number | null; // 价格未知时为 null，禁止臆造
}

export async function generateText(opts: {
  system?: string;
  prompt: string;
  maxTokens?: number;
  temperature?: number;
}): Promise<GlmTextResult> {
  const key = process.env.GLM_API_KEY;
  if (!key) throw new Error("[glm] 缺少 GLM_API_KEY 环境变量（服务端）");

  const res = await fetch(`${GLM_BASE}/chat/completions`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${key}` },
    body: JSON.stringify({
      model: GLM_MODEL,
      messages: [
        ...(opts.system ? [{ role: "system", content: opts.system }] : []),
        { role: "user", content: opts.prompt },
      ],
      max_tokens: opts.maxTokens ?? 4096,
      temperature: opts.temperature ?? 0.7,
      stream: false,
    }),
  });

  if (!res.ok) {
    // 双模型铁律：GLM 失败不得切换其他模型，直接抛错停止
    throw new Error(`[glm] HTTP ${res.status}: ${await res.text()}`);
  }
  const data = await res.json();
  return {
    content: data.choices?.[0]?.message?.content ?? "",
    model: data.model ?? GLM_MODEL,
    usage: data.usage ?? null,
    cost_cny: null, // glm-5.3 价格未确认，记录 token 后由人工按账单核对
  };
}

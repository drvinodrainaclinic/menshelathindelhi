// Thin client for the Claude API (https://platform.claude.com/docs).
// Server-only: needs ANTHROPIC_API_KEY in .env.local / Vercel → Settings → Environment Variables.

const ANTHROPIC_URL = (process.env.ANTHROPIC_BASE_URL?.trim() || "https://api.anthropic.com") + "/v1/messages";

/** Model for content / SEO generation in the admin (quality matters more than speed). */
export const CONTENT_MODEL = process.env.ANTHROPIC_MODEL?.trim() || "claude-sonnet-5-5";
/** Model for the public website chat assistant (fastest & cheapest). */
export const CHAT_MODEL = process.env.ANTHROPIC_CHAT_MODEL?.trim() || "claude-haiku-5-5";

export function isClaudeConfigured(): boolean {
  return Boolean(process.env.ANTHROPIC_API_KEY?.trim());
}

export type ChatTurn = { role: "user" | "assistant"; content: string };

type CallOptions = {
  model?: string;
  maxTokens?: number;
  /** Cache the (long, unchanging) system prompt to cut cost and latency on repeat calls. */
  cacheSystem?: boolean;
  timeoutMs?: number;
};

async function callClaude(
  systemPrompt: string,
  messages: ChatTurn[],
  { model = CONTENT_MODEL, maxTokens = 1600, cacheSystem = false, timeoutMs = 45000 }: CallOptions = {}
): Promise<{ text: string; usedClaude: boolean; error?: string }> {
  const apiKey = process.env.ANTHROPIC_API_KEY?.trim();
  if (!apiKey) {
    return {
      text: "",
      usedClaude: false,
      error: "ANTHROPIC_API_KEY not configured — using built-in fallback.",
    };
  }

  try {
    const res = await fetch(ANTHROPIC_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model,
        max_tokens: maxTokens,
        system: cacheSystem
          ? [{ type: "text", text: systemPrompt, cache_control: { type: "ephemeral" } }]
          : systemPrompt,
        messages,
      }),
      signal: AbortSignal.timeout(timeoutMs),
      cache: "no-store",
    });

    if (!res.ok) {
      const errText = await res.text().catch(() => "");
      return {
        text: "",
        usedClaude: false,
        error: `Claude API HTTP ${res.status}: ${errText.slice(0, 180)}`,
      };
    }

    const data = (await res.json()) as {
      content?: Array<{ type: string; text?: string }>;
    };
    const text =
      data.content
        ?.filter((c) => c.type === "text" && c.text)
        .map((c) => c.text)
        .join("\n")
        .trim() || "";

    return { text, usedClaude: true };
  } catch (e) {
    return {
      text: "",
      usedClaude: false,
      error: e instanceof Error ? e.message : "Claude API request failed.",
    };
  }
}

/** Single prompt → answer. Used by the admin SEO / content tools. */
export async function askClaude(
  systemPrompt: string,
  userPrompt: string,
  maxTokens = 1600
): Promise<{ text: string; usedClaude: boolean; error?: string }> {
  return callClaude(systemPrompt, [{ role: "user", content: userPrompt }], { maxTokens });
}

/** Multi-turn conversation. Used by the website chat assistant. */
export async function askClaudeChat(
  systemPrompt: string,
  messages: ChatTurn[],
  opts: CallOptions = {}
) {
  return callClaude(systemPrompt, messages, { model: CHAT_MODEL, maxTokens: 500, cacheSystem: true, timeoutMs: 25000, ...opts });
}
